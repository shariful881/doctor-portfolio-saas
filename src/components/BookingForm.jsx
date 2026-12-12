import { useMemo, useState } from 'react'
import { slotsOf, countActive, createBooking } from '../store.js'
import { bn, fmtDate, fmtRange, nextDates, validBdPhone } from '../utils.js'

export default function BookingForm({ site, slotId: initialSlot, onClose, source = "web" }) {
  const slots = slotsOf(site)
  const [slotId, setSlotId] = useState(initialSlot || (slots.length === 1 ? slots[0].id : ''))
  const slot = slots.find((s) => s.id === slotId)
  const [date, setDate] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', age: '', gender: '', patientType: 'new' })
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)
  const [tick, setTick] = useState(0)

  const dates = useMemo(() => {
    if (!slot) return []
    return nextDates(slot.days, 14).map((d) => {
      const used = countActive(site.slug, slot.id, d)
      return { date: d, left: slot.dailyLimit ? slot.dailyLimit - used : null }
    })
    // tick: বুকিংয়ের পর আবার গোনা
  }, [slot, site.slug, tick])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    setError('')
    if (!slot) return setError('আগে চেম্বার বা ডাক্তার বাছাই করুন')
    if (!date) return setError('একটা তারিখ বাছাই করুন')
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
    return (
      <div className="booking-done">
        <div className="done-icon">✓</div>
        <h3>সিরিয়াল নিশ্চিত হয়েছে</h3>
        <div className="serial-big">সিরিয়াল নম্বর <b>{bn(done.serial)}</b></div>
        <dl className="kv">
          <dt>রোগী</dt><dd>{done.name}</dd>
          <dt>তারিখ</dt><dd>{fmtDate(done.date)}</dd>
          <dt>সময়</dt><dd>{fmtRange(slot.start, slot.end)}</dd>
          <dt>{site.kind === 'doctor' ? 'চেম্বার' : 'ডাক্তার'}</dt>
          <dd>{slot.name}{slot.address ? `, ${slot.address}` : ''}</dd>
          {slot.fee ? (<><dt>ফি</dt><dd>৳{bn(slot.fee)}</dd></>) : null}
          <dt>বুকিং কোড</dt><dd><code>{done.code}</code></dd>
        </dl>
        <p className="muted small">চেম্বারে এসে সিরিয়াল নম্বর বা বুকিং কোড বলুন। পরের সংস্করণে SMS-এও যাবে।</p>
        <div className="row-gap">
          <button className="btn ghost" onClick={() => { setDone(null); setDate(''); setForm({ name: '', phone: '', age: '', gender: '', patientType: 'new' }) }}>আরেকটা সিরিয়াল</button>
          {onClose && <button className="btn" onClick={onClose}>বন্ধ করুন</button>}
        </div>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      {slots.length > 1 && (
        <div className="field">
          <label>{site.kind === 'doctor' ? '১. চেম্বার বাছাই করুন' : '১. ডাক্তার বাছাই করুন'}</label>
          <div className="choice-list">
            {slots.map((s) => (
              <button type="button" key={s.id} className={'choice' + (s.id === slotId ? ' on' : '')} onClick={() => { setSlotId(s.id); setDate('') }}>
                <b>{s.name}</b>
                <span className="muted small">{s.specialty || s.address} · {fmtRange(s.start, s.end)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {slot && (
        <div className="field">
          <label>{slots.length > 1 ? '২. ' : '১. '}তারিখ বাছাই করুন</label>
          {dates.length === 0 ? (
            <p className="muted">সামনের দুই সপ্তাহে কোনো দিন খোলা নেই।</p>
          ) : (
            <div className="date-grid">
              {dates.map((d) => (
                <button type="button" key={d.date} disabled={d.left !== null && d.left <= 0}
                  className={'date-chip' + (d.date === date ? ' on' : '')} onClick={() => setDate(d.date)}>
                  <span>{fmtDate(d.date)}</span>
                  <small>{d.left === null ? '' : d.left <= 0 ? 'পূর্ণ' : `${bn(d.left)}টা খালি`}</small>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {slot && date && (
        <>
          <div className="field">
            <label>{slots.length > 1 ? '৩. ' : '২. '}রোগীর তথ্য</label>
            <div className="grid-2">
              <input placeholder="রোগীর নাম *" value={form.name} onChange={set('name')} />
              <input placeholder="মোবাইল নম্বর *" inputMode="tel" value={form.phone} onChange={set('phone')} />
              <input placeholder="বয়স" inputMode="numeric" value={form.age} onChange={set('age')} />
              <select value={form.gender} onChange={set('gender')}>
                <option value="">লিঙ্গ</option>
                <option value="male">পুরুষ</option>
                <option value="female">মহিলা</option>
                <option value="other">অন্যান্য</option>
              </select>
            </div>
            <div className="radio-row">
              <label><input type="radio" name="pt" checked={form.patientType === 'new'} onChange={() => setForm({ ...form, patientType: 'new' })} /> নতুন রোগী</label>
              <label><input type="radio" name="pt" checked={form.patientType === 'old'} onChange={() => setForm({ ...form, patientType: 'old' })} /> পুরনো রোগী (রিপোর্ট দেখাতে)</label>
            </div>
          </div>
          {error && <div className="alert error">{error}</div>}
          <button className="btn btn-lg block" type="submit">সিরিয়াল নিশ্চিত করুন</button>
        </>
      )}
      {error && !(slot && date) && <div className="alert error">{error}</div>}
    </form>
  )
}
