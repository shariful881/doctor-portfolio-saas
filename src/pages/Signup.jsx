import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { saveSite, slugTaken } from '../store.js'
import { THEMES } from '../config.js'
import { DAYS_SHORT, slugify, uid, validBdPhone } from '../utils.js'

const emptySlot = (kind) => ({
  id: uid(), name: '', address: '', specialty: '', degrees: '', days: [6, 0, 1, 2, 3],
  start: '17:00', end: '21:00', fee: '', oldFee: '', serialPhone: '', dailyLimit: 30, kind,
})

function DayPicker({ value, onChange }) {
  const order = [6, 0, 1, 2, 3, 4, 5]
  return (
    <div className="day-picker">
      {order.map((d) => (
        <button type="button" key={d} className={'day' + (value.includes(d) ? ' on' : '')}
          onClick={() => onChange(value.includes(d) ? value.filter((x) => x !== d) : [...value, d])}>{DAYS_SHORT[d]}</button>
      ))}
    </div>
  )
}

function SlotEditor({ kind, slot, onChange, onRemove, canRemove }) {
  const set = (k) => (e) => onChange({ ...slot, [k]: e.target.value })
  const isDoctorSite = kind === 'doctor'
  return (
    <div className="card slot-editor">
      <div className="grid-2">
        <input placeholder={isDoctorSite ? 'চেম্বারের নাম *' : 'ডাক্তারের নাম *'} value={slot.name} onChange={set('name')} />
        {isDoctorSite
          ? <input placeholder="ঠিকানা (এলাকা, শহর)" value={slot.address} onChange={set('address')} />
          : <input placeholder="বিশেষজ্ঞতা (যেমন: মেডিসিন)" value={slot.specialty} onChange={set('specialty')} />}
        {!isDoctorSite && <input placeholder="ডিগ্রি" value={slot.degrees} onChange={set('degrees')} />}
      </div>
      <label className="small muted">কোন দিন বসেন</label>
      <DayPicker value={slot.days} onChange={(days) => onChange({ ...slot, days })} />
      <div className="grid-3">
        <label className="small">শুরু<input type="time" value={slot.start} onChange={set('start')} /></label>
        <label className="small">শেষ<input type="time" value={slot.end} onChange={set('end')} /></label>
        <label className="small">দিনে সর্বোচ্চ রোগী<input type="number" min="1" value={slot.dailyLimit} onChange={set('dailyLimit')} /></label>
        <label className="small">ফি (নতুন রোগী)<input type="number" min="0" value={slot.fee} onChange={set('fee')} /></label>
        {isDoctorSite && <label className="small">ফি (পুরনো রোগী)<input type="number" min="0" value={slot.oldFee} onChange={set('oldFee')} /></label>}
        {isDoctorSite && <label className="small">সিরিয়ালের ফোন<input inputMode="tel" value={slot.serialPhone} onChange={set('serialPhone')} /></label>}
      </div>
      {canRemove && <button type="button" className="btn ghost small-btn danger" onClick={onRemove}>মুছে দিন</button>}
    </div>
  )
}

export default function Signup() {
  const nav = useNavigate()
  const [kind, setKind] = useState('')
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [d, setD] = useState({
    name: '', degrees: '', designation: '', specialty: '', bmdc: '', workplace: '', experienceYears: '',
    phone: '', whatsapp: '', about: '', treatsText: '', tagline: '', address: '', hours: '', servicesText: '',
    theme: 'clean', slug: '',
  })
  const [slots, setSlots] = useState([emptySlot('doctor')])
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value })

  const total = 4
  function next() {
    setError('')
    if (step === 1) {
      if (d.name.trim().length < 3) return setError(kind === 'doctor' ? 'নাম লিখুন (যেমন: ডাঃ করিম উদ্দিন)' : 'ক্লিনিক বা চেম্বারের নাম লিখুন')
      if (!validBdPhone(d.phone)) return setError('সঠিক মোবাইল নম্বর দিন')
      if (kind === 'doctor' && !d.specialty.trim()) return setError('বিশেষজ্ঞতা লিখুন')
      if (kind === 'clinic' && !d.address.trim()) return setError('ঠিকানা লিখুন')
    }
    if (step === 3) {
      if (slots.some((s) => !s.name.trim())) return setError(kind === 'doctor' ? 'প্রতিটা চেম্বারের নাম দিন' : 'প্রতিটা ডাক্তারের নাম দিন')
      if (slots.some((s) => s.days.length === 0)) return setError('প্রতিটার অন্তত একটা দিন বাছাই করুন')
    }
    setStep(step + 1)
  }

  function finish() {
    setError('')
    const slug = slugify(d.slug)
    if (slug.length < 3) return setError('সাইটের ঠিকানা ইংরেজি অক্ষরে কমপক্ষে ৩ অক্ষর দিন')
    if (slugTaken(slug)) return setError('এই ঠিকানা আগেই নেওয়া, আরেকটা দিন')
    const cleanSlots = slots.map(({ kind: _k, ...s }) => ({
      ...s, fee: Number(s.fee) || 0, oldFee: Number(s.oldFee) || 0, dailyLimit: Number(s.dailyLimit) || 0,
    }))
    const base = { id: uid(), kind, slug, theme: d.theme, name: d.name.trim(), phone: d.phone, about: d.about.trim() }
    const site = kind === 'doctor'
      ? {
          ...base, degrees: d.degrees, designation: d.designation, specialty: d.specialty, bmdc: d.bmdc, verified: false,
          workplace: d.workplace, experienceYears: Number(d.experienceYears) || 0, whatsapp: d.whatsapp,
          treats: d.treatsText.split(/[,،\n]/).map((t) => t.trim()).filter(Boolean), chambers: cleanSlots,
        }
      : {
          ...base, tagline: d.tagline, address: d.address, hours: d.hours,
          services: d.servicesText.split('\n').map((l) => {
            const m = l.match(/^(.*?)[\s,:-]+(\d+)\s*$/)
            return m ? { name: m[1].trim(), price: Number(m[2]) } : null
          }).filter(Boolean),
          doctors: cleanSlots,
        }
    saveSite(site)
    nav((kind === 'doctor' ? '/d/' : '/c/') + slug)
  }

  if (!kind) {
    return (
      <Layout>
        <section className="section">
          <div className="container narrow">
            <h1>নিজের সাইট বানান</h1>
            <p className="muted">কার জন্য সাইট বানাচ্ছেন?</p>
            <div className="cards-2">
              <button className="card kind-card" onClick={() => { setKind('doctor'); setSlots([emptySlot('doctor')]) }}>
                <div className="feature-icon">👨‍⚕️</div><h3>ডাক্তার</h3><p className="muted">নিজের প্রোফাইল, চেম্বার আর সিরিয়াল</p>
              </button>
              <button className="card kind-card" onClick={() => { setKind('clinic'); setSlots([{ ...emptySlot('clinic'), start: '16:00', end: '20:00', dailyLimit: 25 }]); setD({ ...d, theme: 'navy' }) }}>
                <div className="feature-icon">🏥</div><h3>ক্লিনিক বা চেম্বার</h3><p className="muted">কয়েকজন ডাক্তার, সেবা ও দাম, সিরিয়াল</p>
              </button>
            </div>
          </div>
        </section>
      </Layout>
    )
  }

  const isDoc = kind === 'doctor'
  return (
    <Layout>
      <section className="section">
        <div className="container narrow">
          <div className="wizard-top">
            <button className="link-btn" onClick={() => (step === 1 ? setKind('') : setStep(step - 1))}>‹ পেছনে</button>
            <span className="muted small">ধাপ {['১', '২', '৩', '৪'][step - 1]} / ৪</span>
          </div>
          <div className="progress"><div style={{ width: (step / total) * 100 + '%' }} /></div>

          {step === 1 && (
            <div className="card form-card">
              <h2>{isDoc ? 'আপনার পরিচয়' : 'ক্লিনিকের পরিচয়'}</h2>
              {isDoc ? (
                <div className="grid-2">
                  <input placeholder="নাম * (যেমন: ডাঃ করিম উদ্দিন)" value={d.name} onChange={set('name')} />
                  <input placeholder="ডিগ্রি (যেমন: এমবিবিএস, এফসিপিএস)" value={d.degrees} onChange={set('degrees')} />
                  <input placeholder="পদবি (যেমন: সহকারী অধ্যাপক)" value={d.designation} onChange={set('designation')} />
                  <input placeholder="বিশেষজ্ঞতা * (যেমন: মেডিসিন বিশেষজ্ঞ)" value={d.specialty} onChange={set('specialty')} />
                  <input placeholder="কর্মস্থল (যেমন: শজিমেক হাসপাতাল)" value={d.workplace} onChange={set('workplace')} />
                  <input placeholder="BMDC নম্বর" value={d.bmdc} onChange={set('bmdc')} />
                  <input placeholder="মোবাইল নম্বর *" inputMode="tel" value={d.phone} onChange={set('phone')} />
                  <input placeholder="অভিজ্ঞতা (বছর)" inputMode="numeric" value={d.experienceYears} onChange={set('experienceYears')} />
                </div>
              ) : (
                <div className="grid-2">
                  <input placeholder="ক্লিনিক বা চেম্বারের নাম *" value={d.name} onChange={set('name')} />
                  <input placeholder="এক লাইনে পরিচয়" value={d.tagline} onChange={set('tagline')} />
                  <input placeholder="ঠিকানা *" value={d.address} onChange={set('address')} />
                  <input placeholder="খোলার সময় (যেমন: প্রতিদিন সকাল ৯টা – রাত ১০টা)" value={d.hours} onChange={set('hours')} />
                  <input placeholder="মোবাইল নম্বর *" inputMode="tel" value={d.phone} onChange={set('phone')} />
                </div>
              )}
              <p className="muted small">আসল সংস্করণে এই নম্বরে OTP যাবে, সেটাই লগইন।</p>
            </div>
          )}

          {step === 2 && (
            <div className="card form-card">
              <h2>{isDoc ? 'আপনার সম্পর্কে' : 'সেবা ও দাম'}</h2>
              <textarea rows="4" placeholder={isDoc ? 'নিজের সম্পর্কে কয়েক লাইন' : 'ক্লিনিক সম্পর্কে কয়েক লাইন'} value={d.about} onChange={set('about')} />
              {isDoc ? (
                <>
                  <textarea rows="3" placeholder="কোন কোন সমস্যার চিকিৎসা করেন, কমা দিয়ে (যেমন: ডায়াবেটিস, উচ্চ রক্তচাপ)" value={d.treatsText} onChange={set('treatsText')} />
                  <input placeholder="WhatsApp নম্বর (ঐচ্ছিক)" inputMode="tel" value={d.whatsapp} onChange={set('whatsapp')} />
                </>
              ) : (
                <textarea rows="6" placeholder={'প্রতি লাইনে একটা পরীক্ষা ও দাম, যেমন:\nসিবিসি 400\nইসিজি 400'} value={d.servicesText} onChange={set('servicesText')} />
              )}
            </div>
          )}

          {step === 3 && (
            <div className="form-card">
              <h2>{isDoc ? 'চেম্বার ও সময়' : 'ডাক্তার ও সময়'}</h2>
              {slots.map((s, i) => (
                <SlotEditor key={s.id} kind={kind} slot={s} canRemove={slots.length > 1}
                  onChange={(ns) => setSlots(slots.map((x, j) => (j === i ? ns : x)))}
                  onRemove={() => setSlots(slots.filter((_, j) => j !== i))} />
              ))}
              <button type="button" className="btn ghost" onClick={() => setSlots([...slots, emptySlot(kind)])}>
                + আরেকটা {isDoc ? 'চেম্বার' : 'ডাক্তার'}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="card form-card">
              <h2>ডিজাইন ও ঠিকানা</h2>
              <div className="theme-pick">
                {Object.entries(THEMES).map(([k, t]) => (
                  <button type="button" key={k} className={'theme-opt' + (d.theme === k ? ' on' : '')} onClick={() => setD({ ...d, theme: k })}>
                    <span className="swatch" style={{ background: t.hero, borderColor: t.primary }} />
                    {t.label}
                  </button>
                ))}
              </div>
              <label className="small">সাইটের ঠিকানা (ইংরেজি অক্ষরে)</label>
              <div className="slug-row">
                <input placeholder="dr-karim" value={d.slug} onChange={set('slug')} />
              </div>
              <p className="muted small">আপনার সাইট: …/#/{isDoc ? 'd' : 'c'}/{slugify(d.slug) || 'dr-karim'}। ডোমেইন কেনার পর এটা হবে dr-karim.আমাদের-ডোমেইন.com।</p>
            </div>
          )}

          {error && <div className="alert error">{error}</div>}
          <div className="wizard-actions">
            {step < total
              ? <button className="btn btn-lg" onClick={next}>পরের ধাপ</button>
              : <button className="btn btn-lg" onClick={finish}>সাইট চালু করুন</button>}
          </div>
          <p className="muted small center">ডেমো: সাইটটা শুধু এই ব্রাউজারে জমা থাকবে। <Link to="/">হোম</Link></p>
        </div>
      </section>
    </Layout>
  )
}
