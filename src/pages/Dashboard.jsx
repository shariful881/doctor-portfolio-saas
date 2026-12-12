import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, listBookings, setBookingStatus, slotsOf } from '../store.js'
import { bn, fmtDate, fmtRange, isoDate, today } from '../utils.js'
import { DemoBanner } from '../components/Layout.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import NotFound from './NotFound.jsx'

const STATUS = {
  booked: { label: 'বুকড', cls: 'st-booked' },
  arrived: { label: 'এসেছেন', cls: 'st-arrived' },
  seen: { label: 'দেখা শেষ', cls: 'st-seen' },
  noshow: { label: 'আসেননি', cls: 'st-noshow' },
  cancelled: { label: 'বাতিল', cls: 'st-cancelled' },
}

function shift(iso, n) {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return isoDate(d)
}

export default function Dashboard() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [date, setDate] = useState(today())
  const [slotId, setSlotId] = useState('')
  const [tick, setTick] = useState(0)
  const [adding, setAdding] = useState(false)
  const [q, setQ] = useState('')

  const rows = useMemo(() => (site ? listBookings(site.slug, { date, slotId: slotId || undefined }) : []), [site, date, slotId, tick])
  if (!site) return <NotFound text="এই সাইট পাওয়া যায়নি।" />
  const slots = slotsOf(site)
  const slotName = (id) => slots.find((s) => s.id === id)?.name || ''
  const shown = rows.filter((r) => !q || r.name.includes(q) || r.phone.includes(q) || r.code.includes(q.toUpperCase()))
  const count = (st) => rows.filter((r) => r.status === st).length
  const siteLink = (site.kind === 'doctor' ? '/d/' : '/c/') + site.slug

  function act(id, st) {
    setBookingStatus(id, st)
    setTick((t) => t + 1)
  }

  return (
    <div className="dash">
      <DemoBanner />
      <header className="dash-head">
        <div className="container dash-head-row">
          <div>
            <div className="muted small">ড্যাশবোর্ড</div>
            <b>{site.name}</b>
          </div>
          <div className="row-gap">
            <Link className="btn ghost" to={siteLink}>সাইট দেখুন</Link>
            <button className="btn" onClick={() => setAdding(true)}>+ ফোনের সিরিয়াল</button>
          </div>
        </div>
      </header>

      <main className="container dash-main">
        <div className="alert info small">ডেমো: এখানে কোনো লগইন নেই, আর তালিকা শুধু এই ব্রাউজারের সিরিয়াল দেখায়। আসল সংস্করণে মালিক ও সহকারীর আলাদা লগইন থাকবে।</div>

        <div className="dash-controls">
          <div className="date-nav">
            <button className="icon-btn" onClick={() => setDate(shift(date, -1))} aria-label="আগের দিন">‹</button>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value || today())} />
            <button className="icon-btn" onClick={() => setDate(shift(date, 1))} aria-label="পরের দিন">›</button>
            {date !== today() && <button className="btn ghost small-btn" onClick={() => setDate(today())}>আজ</button>}
          </div>
          {slots.length > 1 && (
            <select value={slotId} onChange={(e) => setSlotId(e.target.value)}>
              <option value="">{site.kind === 'doctor' ? 'সব চেম্বার' : 'সব ডাক্তার'}</option>
              {slots.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          )}
          <input className="search small-search" placeholder="নাম, নম্বর বা কোড" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        <h2 className="dash-date">{fmtDate(date)}</h2>
        {(() => {
          const cur = rows.find((r) => r.status === 'arrived') || rows.find((r) => r.status === 'booked')
          if (!cur) return null
          return (
            <div className="now-card card">
              <div>
                <div className="muted small">এখন ডাকুন</div>
                <div className="now-num">{bn(cur.serial)} নম্বর · {cur.name}</div>
                <div className="muted small">রোগীরা "আমার সিরিয়াল" পাতায় এই নম্বর চলতে দেখবেন।</div>
              </div>
              <button className="btn btn-lg" onClick={() => act(cur.id, 'seen')}>দেখা শেষ, পরের জন</button>
            </div>
          )
        })()}
        <div className="stats">
          <div className="stat"><span>{bn(rows.filter((r) => r.status !== 'cancelled').length)}</span>মোট সিরিয়াল</div>
          <div className="stat"><span>{bn(count('arrived'))}</span>অপেক্ষায়</div>
          <div className="stat"><span>{bn(count('seen'))}</span>দেখা শেষ</div>
          <div className="stat"><span>{bn(count('noshow'))}</span>আসেননি</div>
        </div>

        {shown.length === 0 ? (
          <div className="empty card">
            <p>এই দিনে কোনো সিরিয়াল নেই।</p>
            <Link to={siteLink}>সাইটে গিয়ে একটা পরীক্ষামূলক সিরিয়াল নিন</Link>
          </div>
        ) : (
          <div className="queue">
            {shown.map((r) => (
              <div className={'queue-row card ' + (r.status === 'cancelled' ? 'faded' : '')} key={r.id}>
                <div className="q-serial">{bn(r.serial)}</div>
                <div className="grow">
                  <b>{r.name}</b> <span className={'status ' + STATUS[r.status].cls}>{STATUS[r.status].label}</span>
                  <div className="muted small">
                    {bn(r.phone)}{r.age ? ` · ${bn(r.age)} বছর` : ''} · {r.patientType === 'old' ? 'পুরনো' : 'নতুন'} · {r.source === 'phone' ? 'ফোনে' : 'অনলাইনে'} · কোড {r.code}
                    {slots.length > 1 && !slotId ? ` · ${slotName(r.slotId)}` : ''}
                  </div>
                </div>
                <div className="q-actions">
                  {r.status === 'booked' && <>
                    <button className="btn small-btn" onClick={() => act(r.id, 'arrived')}>এসেছেন</button>
                    <button className="btn ghost small-btn" onClick={() => act(r.id, 'noshow')}>আসেননি</button>
                  </>}
                  {r.status === 'arrived' && <button className="btn small-btn" onClick={() => act(r.id, 'seen')}>দেখা শেষ</button>}
                  {['booked', 'arrived'].includes(r.status) && <button className="btn ghost small-btn danger" onClick={() => act(r.id, 'cancelled')}>বাতিল</button>}
                  {['seen', 'noshow', 'cancelled'].includes(r.status) && <button className="btn ghost small-btn" onClick={() => act(r.id, 'booked')}>আগের অবস্থায়</button>}
                </div>
              </div>
            ))}
          </div>
        )}

        <section className="block">
          <h3>সময়সূচি</h3>
          <ul className="plain">
            {slots.map((s) => <li key={s.id}><b>{s.name}</b>: {fmtRange(s.start, s.end)}, দিনে সর্বোচ্চ {bn(s.dailyLimit || '∞')} জন</li>)}
          </ul>
        </section>
      </main>

      {adding && (
        <Modal title="ফোনে আসা সিরিয়াল যোগ" onClose={() => { setAdding(false); setTick((t) => t + 1) }}>
          <BookingForm site={site} source="phone" onClose={() => { setAdding(false); setTick((t) => t + 1) }} />
        </Modal>
      )}
    </div>
  )
}
