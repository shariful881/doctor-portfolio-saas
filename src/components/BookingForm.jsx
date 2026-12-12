import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { slotsOf, countActive, createBooking, estTime } from '../store.js'
import { bn, fmtDate, fmtRange, fmtTime, nextDates, validBdPhone, today, DAYS_SHORT } from '../utils.js'

const EMPTY = { name: '', phone: '', age: '', gender: '', patientType: 'new' }

function dayParts(iso) {
  const d = new Date(iso + 'T00:00:00')
  const t = today()
  const tm = new Date(); tm.setDate(tm.getDate() + 1)
  const label = iso === t ? 'আজ' : iso === `${tm.getFullYear()}-${String(tm.getMonth() + 1).padStart(2, '0')}-${String(tm.getDate()).padStart(2, '0')}` ? 'আগামীকাল' : DAYS_SHORT[d.getDay()]
  return { label, num: bn(d.getDate()) }
}

export default function BookingForm({ site, slotId: initialSlot, onClose, source = 'web' }) {
  const slots = slotsOf(site)
  const [slotId, setSlotId] = useState(initialSlot || (slots.length === 1 ? slots[0].id : ''))
  const slot = slots.find((s) => s.id === slotId)
  const [date, setDate] = useState('')
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)
  const [tick, setTick] = useState(0)
  const [more, setMore] = useState(false)
  const isStaff = source !== 'web'

  const dates = useMemo(() => {
    if (!slot) return []
    const now = new Date()
    const mins = now.getHours() * 60 + now.getMinutes()
    const [eh, em] = slot.end.split(':').map(Number)
    return nextDates(slot.days, 14)
      .filter((d) => isStaff || d !== today() || mins < eh * 60 + em)
      .map((d) => {
        const used = countActive(site.slug, slot.id, d)
        return { date: d, used, left: slot.dailyLimit ? slot.dailyLimit - used : null }
      })
  }, [slot, site.slug, tick, isStaff])

  const chosen = dates.find((d) => d.date === date)
  const step = !slot ? 1 : !date ? (slots.length > 1 ? 2 : 1) : slots.length > 1 ? 3 : 2
  const totalSteps = slots.length > 1 ? 3 : 2
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    setError('')
    if (form.name.trim().length < 2) return setError('রোগীর নাম লিখুন')
    if (!validBdPhone(form.phone)) return setError('সঠিক মোবাইল নম্বর দিন (০১ দিয়ে শুরু, ১১ সংখ্যা)')
    try {
      const b = createBooking({ site, slotId: slot.id, date, source, ...form })
      setDone(b)
      setTick((t) => t + 1)
    } catch (err) {
      setError(err.message)
    }
  }

  if (done) {
    const at = estTime(slot, done.serial)
    return (
      <div className="booking-done">
        <div className="done-icon"><Icon name="check" size={30} stroke={3} /></div>
        <h3>সিরিয়াল নিশ্চিত হয়েছে</h3>
        <p className="muted small">নিচের টিকিটের স্ক্রিনশট রেখে দিন</p>
        <div className="ticket">
          <div className="ticket-top">
            <div>
              <div className="muted small">সিরিয়াল নম্বর</div>
              <div className="ticket-serial">{bn(done.serial)}</div>
            </div>
            <div className="right">
              <div className="muted small">আনুমানিক সময়</div>
              <div className="ticket-time">{fmtTime(at)}</div>
            </div>
          </div>
          <dl className="kv">
            <dt>রোগী</dt><dd>{done.name}</dd>
            <dt>তারিখ</dt><dd>{fmtDate(done.date)}</dd>
            <dt>{site.kind === 'doctor' ? 'চেম্বার' : 'ডাক্তার'}</dt>
            <dd>{slot.name}{slot.address ? `, ${slot.address}` : ''}{slot.room ? ` (${slot.room})` : ''}</dd>
            {slot.fee ? (<><dt>ফি</dt><dd>৳{bn(slot.fee)}, চেম্বারে দেবেন</dd></>) : null}
            <dt>বুকিং কোড</dt><dd><code className="code">{done.code}</code></dd>
          </dl>
        </div>
        <ul className="tips">
          <li className="tips-title"><Icon name="info" size={15} />চেম্বারে আসার আগে</li>
          <li>আনুমানিক সময়ের ১৫ মিনিট আগে আসুন। আগের রোগী কম-বেশি হলে সময় বদলাতে পারে।</li>
          <li>এই পাতার স্ক্রিনশট রাখুন, অথবা কোডটা লিখে রাখুন।</li>
          <li>পুরনো প্রেসক্রিপশন আর রিপোর্ট সাথে আনুন।</li>
        </ul>
        <div className="row-gap">
          {!isStaff && <Link className="btn" to={`/s/${site.slug}?code=${done.code}`} onClick={onClose}>সিরিয়ালের অবস্থা দেখুন</Link>}
          <button className="btn ghost" onClick={() => { setDone(null); setDate(''); setForm(EMPTY) }}>আরেকটা সিরিয়াল</button>
          {onClose && isStaff && <button className="btn" onClick={onClose}>বন্ধ করুন</button>}
        </div>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="stepper" aria-hidden>
        {(totalSteps === 3 ? [site.kind === 'doctor' ? 'চেম্বার' : 'ডাক্তার', 'দিন', 'তথ্য'] : ['দিন', 'তথ্য']).map((t, i) => (
          <span key={i} className={'step-item' + (i + 1 < step ? ' done' : i + 1 === step ? ' on' : '')}>
            <span className="step-dot">{i + 1 < step ? <Icon name="check" size={13} stroke={3} /> : bn(i + 1)}</span>{t}
          </span>
        ))}
      </div>

      {slots.length > 1 && (
        <div className="field">
          <label>{site.kind === 'doctor' ? 'কোন চেম্বারে দেখাবেন?' : 'কোন ডাক্তার দেখাবেন?'}</label>
          <div className="choice-list">
            {slots.map((s) => (
              <button type="button" key={s.id} className={'choice' + (s.id === slotId ? ' on' : '')}
                onClick={() => { setSlotId(s.id); setDate(''); setError('') }}>
                <span className="choice-main"><b>{s.name}</b>{s.id === slotId && <Icon name="check" size={16} stroke={2.6} />}</span>
                <span className="muted small">{s.specialty || s.address} · {fmtRange(s.start, s.end)}{s.fee ? ` · ৳${bn(s.fee)}` : ''}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {slot && (
        <div className="field">
          <label>কোন দিন আসবেন?</label>
          {dates.length === 0 ? (
            <p className="muted">সামনের দুই সপ্তাহে কোনো দিন খোলা নেই।</p>
          ) : (
            <div className="date-grid">
              {(more ? dates : dates.slice(0, 8)).map((d) => {
                const p = dayParts(d.date)
                const full = d.left !== null && d.left <= 0
                return (
                  <button type="button" key={d.date} disabled={full}
                    className={'date-pill' + (d.date === date ? ' on' : '') + (d.left !== null && d.left <= 5 && !full ? ' few' : '')}
                    onClick={() => { setDate(d.date); setError('') }}>
                    <span className="dp-day">{p.label}</span>
                    <span className="dp-num">{p.num}</span>
                    <span className="dp-left">{d.left === null ? 'খোলা' : full ? 'পূর্ণ' : `${bn(d.left)} খালি`}</span>
                  </button>
                )
              })}
            </div>
          )}
          {dates.length > 8 && <button type="button" className="more-dates" onClick={() => setMore(!more)}>{more ? 'কম দেখান' : `আরও ${bn(dates.length - 8)}টা দিন`}<Icon name="chevron-down" size={16} className={more ? 'flip' : ''} /></button>}
          {chosen && (
            <div className="preview">
              <Icon name="clock" size={18} />
              <span>আপনার সিরিয়াল হবে আনুমানিক <b>{bn(chosen.used + 1)} নম্বর</b>, সময় <b>{fmtTime(estTime(slot, chosen.used + 1))}</b></span>
            </div>
          )}
        </div>
      )}

      {slot && date && (
        <>
          <div className="field">
            <label>রোগীর তথ্য</label>
            <div className="grid-2">
              <div className="input-ic"><Icon name="user" size={17} /><input placeholder="রোগীর নাম *" autoComplete="name" value={form.name} onChange={set('name')} /></div>
              <div className="input-ic"><Icon name="phone" size={17} /><input placeholder="মোবাইল নম্বর *" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} /></div>
              <input placeholder="বয়স (ঐচ্ছিক)" inputMode="numeric" value={form.age} onChange={set('age')} />
              <select value={form.gender} onChange={set('gender')}>
                <option value="">লিঙ্গ (ঐচ্ছিক)</option>
                <option value="male">পুরুষ</option>
                <option value="female">মহিলা</option>
                <option value="other">অন্যান্য</option>
              </select>
            </div>
            <div className="seg">
              <button type="button" className={form.patientType === 'new' ? 'on' : ''} onClick={() => setForm({ ...form, patientType: 'new' })}>নতুন রোগী</button>
              <button type="button" className={form.patientType === 'old' ? 'on' : ''} onClick={() => setForm({ ...form, patientType: 'old' })}>রিপোর্ট দেখাতে</button>
            </div>
          </div>
          {error && <div className="alert error">{error}</div>}
          <button className="btn btn-lg block" type="submit"><Icon name="calendar-check" size={18} />সিরিয়াল নিশ্চিত করুন</button>
          <p className="form-foot"><Icon name="lock" size={14} />অনলাইনে সিরিয়াল নিতে কোনো টাকা লাগে না। ফি চেম্বারে দেবেন।</p>
        </>
      )}
      {error && !(slot && date) && <div className="alert error">{error}</div>}
    </form>
  )
}
