import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Icon from '../components/Icon.jsx'
import Avatar from '../components/Avatar.jsx'
import { saveSite, slugTaken } from '../store.js'
import { THEMES } from '../config.js'
import { DAYS_SHORT, slugify, uid, validBdPhone, fmtRange, fmtDays } from '../utils.js'

// লেবেলসহ ইনপুট
function F({ label, hint, children, wide }) {
  return (
    <label className={'f' + (wide ? ' wide' : '')}>
      <span className="f-label">{label}</span>
      {children}
      {hint && <span className="f-hint">{hint}</span>}
    </label>
  )
}

const STEP_NAMES = ['পরিচয়', 'বিস্তারিত', 'সময়সূচি', 'ডিজাইন']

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
    <div className="slot-editor">
      <div className="grid-2">
        <F label={isDoctorSite ? 'চেম্বারের নাম *' : 'ডাক্তারের নাম *'}><input placeholder={isDoctorSite ? 'যেমন: সিটি ডায়াগনস্টিক' : 'যেমন: ডাঃ করিম উদ্দিন'} value={slot.name} onChange={set('name')} /></F>
        {isDoctorSite
          ? <F label="ঠিকানা"><input placeholder="এলাকা, শহর" value={slot.address} onChange={set('address')} /></F>
          : <F label="বিশেষজ্ঞতা"><input placeholder="যেমন: মেডিসিন" value={slot.specialty} onChange={set('specialty')} /></F>}
        {!isDoctorSite && <F label="ডিগ্রি"><input placeholder="যেমন: এমবিবিএস, এফসিপিএস" value={slot.degrees} onChange={set('degrees')} /></F>}
      </div>
      <span className="f-label">কোন দিন বসেন</span>
      <DayPicker value={slot.days} onChange={(days) => onChange({ ...slot, days })} />
      <div className="grid-3">
        <F label="শুরু"><input type="time" value={slot.start} onChange={set('start')} /></F>
        <F label="শেষ"><input type="time" value={slot.end} onChange={set('end')} /></F>
        <F label="দিনে সর্বোচ্চ রোগী"><input type="number" min="1" value={slot.dailyLimit} onChange={set('dailyLimit')} /></F>
        <F label="ফি (নতুন রোগী)"><input type="number" min="0" placeholder="৳" value={slot.fee} onChange={set('fee')} /></F>
        {isDoctorSite && <F label="ফি (পুরনো রোগী)"><input type="number" min="0" placeholder="৳" value={slot.oldFee} onChange={set('oldFee')} /></F>}
        {isDoctorSite && <F label="সিরিয়ালের ফোন"><input inputMode="tel" placeholder="01XXXXXXXXX" value={slot.serialPhone} onChange={set('serialPhone')} /></F>}
      </div>
      {canRemove && <button type="button" className="btn ghost btn-sm danger" onClick={onRemove}><Icon name="x" size={15} />মুছে দিন</button>}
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
        <section className="signup-hero">
          <div className="container narrow center">
            <span className="eyebrow">নিবন্ধন · ৩০ দিন ফ্রি</span>
            <h1>নিজের সাইট বানান</h1>
            <p className="section-sub">রোগী এখন গুগলে ডাক্তার খোঁজেন আর অনলাইনে সিরিয়াল নেন। নিজের পেশাদার সাইট বানিয়ে নিন, কার জন্য বানাচ্ছেন বেছে শুরু করুন।</p>
            <div className="signup-points">
              <span><Icon name="search" size={16} />গুগলে খুঁজলে আপনাকে পাওয়া যাবে</span>
              <span><Icon name="calendar-check" size={16} />রোগী অনলাইনে সিরিয়াল নেবেন</span>
              <span><Icon name="award" size={16} />নিজের নামে পেশাদার ওয়েবসাইট</span>
            </div>
          </div>
          <div className="container kind-grid">
            <button className="kind-card" onClick={() => { setKind('doctor'); setSlots([emptySlot('doctor')]) }}>
              <span className="kind-ic"><Icon name="stethoscope" size={28} /></span>
              <h3>আমি ডাক্তার</h3>
              <p>নিজের প্রোফাইল, এক বা একাধিক চেম্বার আর অনলাইন সিরিয়াল</p>
              <ul><li><Icon name="check" size={15} stroke={2.6} />ডিগ্রি, BMDC আর অভিজ্ঞতা</li><li><Icon name="check" size={15} stroke={2.6} />চেম্বারভিত্তিক সময় ও ফি</li><li><Icon name="check" size={15} stroke={2.6} />রোগীর মত আর প্রশ্নোত্তর</li></ul>
              <span className="kind-go">শুরু করুন<Icon name="arrow-right" size={17} /></span>
            </button>
            <button className="kind-card" onClick={() => { setKind('clinic'); setSlots([{ ...emptySlot('clinic'), start: '16:00', end: '20:00', dailyLimit: 25 }]); setD({ ...d, theme: 'navy' }) }}>
              <span className="kind-ic blue"><Icon name="hospital" size={28} /></span>
              <h3>ক্লিনিক বা ডায়াগনস্টিক</h3>
              <p>কয়েকজন ডাক্তার, পরীক্ষা ও দাম, রিসেপশন থেকে সিরিয়াল</p>
              <ul><li><Icon name="check" size={15} stroke={2.6} />প্রতিটা ডাক্তারের আলাদা সিরিয়াল</li><li><Icon name="check" size={15} stroke={2.6} />পরীক্ষার দামের তালিকা</li><li><Icon name="check" size={15} stroke={2.6} />জরুরি কলের বাটন</li></ul>
              <span className="kind-go">শুরু করুন<Icon name="arrow-right" size={17} /></span>
            </button>
          </div>
          <p className="center muted small signup-note"><Icon name="lock" size={14} />ডেমো: নিবন্ধনের তথ্য শুধু এই ব্রাউজারে থাকে, কোথাও পাঠানো হয় না।</p>
        </section>
      </Layout>
    )
  }

  const isDoc = kind === 'doctor'
  const firstSlot = slots[0]
  return (
    <Layout>
      <section className="section wizard">
        <div className="container wizard-grid">
          <div>
            <div className="wizard-top">
              <button className="link-btn" onClick={() => (step === 1 ? setKind('') : setStep(step - 1))}><Icon name="arrow-left" size={16} />পেছনে</button>
              <span className="muted small">{isDoc ? 'ডাক্তারের সাইট' : 'ক্লিনিকের সাইট'}</span>
            </div>
            <ol className="wiz-steps">
              {STEP_NAMES.map((n, i) => (
                <li key={n} className={i + 1 < step ? 'done' : i + 1 === step ? 'on' : ''}>
                  <span>{i + 1 < step ? <Icon name="check" size={14} stroke={3} /> : ['১', '২', '৩', '৪'][i]}</span>{n}
                </li>
              ))}
            </ol>

            {step === 1 && (
              <div className="form-card">
                <h2>{isDoc ? 'আপনার পরিচয়' : 'ক্লিনিকের পরিচয়'}</h2>
                <p className="muted small">ভিজিটিং কার্ডে যা লেখা থাকে, সেটুকুই যথেষ্ট।</p>
                {isDoc ? (
                  <div className="grid-2">
                    <F label="নাম *"><input placeholder="যেমন: ডাঃ করিম উদ্দিন" value={d.name} onChange={set('name')} /></F>
                    <F label="বিশেষজ্ঞতা *"><input placeholder="যেমন: মেডিসিন বিশেষজ্ঞ" value={d.specialty} onChange={set('specialty')} /></F>
                    <F label="ডিগ্রি"><input placeholder="যেমন: এমবিবিএস, এফসিপিএস" value={d.degrees} onChange={set('degrees')} /></F>
                    <F label="পদবি"><input placeholder="যেমন: সহকারী অধ্যাপক" value={d.designation} onChange={set('designation')} /></F>
                    <F label="কর্মস্থল"><input placeholder="হাসপাতাল বা মেডিকেল কলেজ" value={d.workplace} onChange={set('workplace')} /></F>
                    <F label="BMDC নম্বর"><input placeholder="যেমন: A-12345" value={d.bmdc} onChange={set('bmdc')} /></F>
                    <F label="মোবাইল নম্বর *" hint="আসল সংস্করণে এই নম্বরে OTP যাবে"><input placeholder="01XXXXXXXXX" inputMode="tel" value={d.phone} onChange={set('phone')} /></F>
                    <F label="অভিজ্ঞতা (বছর)"><input placeholder="যেমন: ১০" inputMode="numeric" value={d.experienceYears} onChange={set('experienceYears')} /></F>
                  </div>
                ) : (
                  <div className="grid-2">
                    <F label="ক্লিনিকের নাম *"><input placeholder="যেমন: সেবা ডায়াগনস্টিক" value={d.name} onChange={set('name')} /></F>
                    <F label="এক লাইনে পরিচয়"><input placeholder="যেমন: বিশেষজ্ঞ ডাক্তার আর পরীক্ষা এক জায়গায়" value={d.tagline} onChange={set('tagline')} /></F>
                    <F label="ঠিকানা *"><input placeholder="এলাকা, শহর" value={d.address} onChange={set('address')} /></F>
                    <F label="খোলার সময়"><input placeholder="যেমন: প্রতিদিন সকাল ৯টা – রাত ১০টা" value={d.hours} onChange={set('hours')} /></F>
                    <F label="মোবাইল নম্বর *" hint="আসল সংস্করণে এই নম্বরে OTP যাবে"><input placeholder="01XXXXXXXXX" inputMode="tel" value={d.phone} onChange={set('phone')} /></F>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="form-card">
                <h2>{isDoc ? 'আপনার সম্পর্কে' : 'সেবা ও দাম'}</h2>
                <F label={isDoc ? 'নিজের সম্পর্কে' : 'ক্লিনিক সম্পর্কে'} wide><textarea rows="4" placeholder="কয়েক লাইনে লিখুন, রোগী যেন বুঝতে পারেন কী কী সেবা পাবেন" value={d.about} onChange={set('about')} /></F>
                {isDoc ? (
                  <>
                    <F label="কোন কোন সমস্যার চিকিৎসা করেন" hint="কমা দিয়ে আলাদা করুন" wide><textarea rows="3" placeholder="যেমন: ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড" value={d.treatsText} onChange={set('treatsText')} /></F>
                    <F label="WhatsApp নম্বর (ঐচ্ছিক)"><input inputMode="tel" placeholder="01XXXXXXXXX" value={d.whatsapp} onChange={set('whatsapp')} /></F>
                  </>
                ) : (
                  <F label="পরীক্ষা ও দাম" hint="প্রতি লাইনে একটা পরীক্ষা আর দাম" wide><textarea rows="6" placeholder={'সিবিসি 400\nইসিজি 400'} value={d.servicesText} onChange={set('servicesText')} /></F>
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
                  <Icon name="plus" size={17} />আরেকটা {isDoc ? 'চেম্বার' : 'ডাক্তার'}
                </button>
              </div>
            )}

            {step === 4 && (
              <div className="form-card">
                <h2>ডিজাইন ও ঠিকানা</h2>
                <span className="f-label">রঙ বেছে নিন</span>
                <div className="theme-pick">
                  {Object.entries(THEMES).map(([k, t]) => (
                    <button type="button" key={k} className={'theme-opt' + (d.theme === k ? ' on' : '')} onClick={() => setD({ ...d, theme: k })} style={{ '--c': t.primary }}>
                      <span className="swatch" style={{ background: t.primary }}>{d.theme === k && <Icon name="check" size={16} stroke={3} />}</span>
                      {t.label}
                    </button>
                  ))}
                </div>
                <F label="সাইটের ঠিকানা (ইংরেজি অক্ষরে)" hint={`আপনার সাইট: …/#/${isDoc ? 'd' : 'c'}/${slugify(d.slug) || 'dr-karim'}। ডোমেইন কেনার পর এটা হবে নিজের ঠিকানা।`}>
                  <div className="slug-row"><span>chambersite/</span><input placeholder="dr-karim" value={d.slug} onChange={set('slug')} /></div>
                </F>
              </div>
            )}

            {error && <div className="alert error"><Icon name="info" size={18} />{error}</div>}
            <div className="wizard-actions">
              {step < total
                ? <button className="btn btn-lg" onClick={next}>পরের ধাপ<Icon name="arrow-right" size={18} /></button>
                : <button className="btn btn-lg" onClick={finish}><Icon name="zap" size={18} />সাইট চালু করুন</button>}
            </div>
          </div>

          <aside className="preview-col">
            <div className="preview-label"><Icon name="eye" size={16} />রোগী যেভাবে দেখবেন</div>
            <div className="mini-site" style={{ '--p': (THEMES[d.theme] || THEMES.clean).primary, '--ps': (THEMES[d.theme] || THEMES.clean).soft }}>
              <div className="ms-hero">
                {isDoc ? <Avatar name={d.name || 'ডাঃ'} size={56} /> : <span className="ms-logo"><Icon name="hospital" size={26} /></span>}
                <div>
                  <b>{d.name || (isDoc ? 'ডাঃ আপনার নাম' : 'ক্লিনিকের নাম')}</b>
                  <small>{isDoc ? (d.specialty || 'বিশেষজ্ঞতা') : (d.tagline || d.address || 'ঠিকানা')}</small>
                  {isDoc && d.degrees && <small>{d.degrees}</small>}
                </div>
              </div>
              <div className="ms-body">
                <div className="ms-row"><Icon name="pin" size={15} />{firstSlot?.name || (isDoc ? 'চেম্বারের নাম' : 'প্রথম ডাক্তার')}</div>
                <div className="ms-row"><Icon name="clock" size={15} />{fmtDays(firstSlot?.days || [])} · {fmtRange(firstSlot?.start, firstSlot?.end)}</div>
                <div className="ms-btn">অনলাইনে সিরিয়াল নিন</div>
              </div>
            </div>
            <ul className="preview-perks">
              <li><Icon name="shield" size={17} />রোগীর তথ্য শুধু আপনি দেখবেন</li>
              <li><Icon name="phoneapp" size={17} />মোবাইলে সুন্দর দেখায়</li>
              <li><Icon name="globe" size={17} />পরে নিজের ডোমেইন লাগানো যাবে</li>
            </ul>
            <p className="muted small">ডেমো: সাইটটা শুধু এই ব্রাউজারে জমা থাকবে। <Link to="/">হোম</Link></p>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
