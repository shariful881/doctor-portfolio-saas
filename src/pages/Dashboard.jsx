import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, listBookings, setBookingStatus, slotsOf, createBooking } from '../store.js'
import { bn, fmtDate, fmtRange, fmtDays, isoDate, today } from '../utils.js'
import { themeStyle } from '../components/ThemeVars.jsx'
import { DemoBanner } from '../components/Layout.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import NotFound from './NotFound.jsx'
import Icon, { Logo } from '../components/Icon.jsx'
import Avatar from '../components/Avatar.jsx'
import { PLATFORM_NAME } from '../config.js'

const DEMO_PEOPLE = [
  ['রহিমা বেগম', '01711000001', 52, 'female', 'old'], ['আব্দুল করিম', '01711000002', 61, 'male', 'new'],
  ['সাবিনা ইয়াসমিন', '01711000003', 34, 'female', 'new'], ['মোঃ জাহিদ হাসান', '01711000004', 45, 'male', 'old'],
  ['নাসরিন আক্তার', '01711000005', 29, 'female', 'new'], ['হাবিবুর রহমান', '01711000006', 67, 'male', 'new'],
]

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

  const todayWeekday = new Date(date + 'T00:00:00').getDay()
  const openSlot = slots.find((s) => s.days.includes(todayWeekday))
  function addDemo() {
    if (!openSlot) return
    DEMO_PEOPLE.forEach(([name, phone, age, gender, patientType], i) => {
      try {
        const b = createBooking({ site, slotId: openSlot.id, date, name, phone, age: String(age), gender, patientType, source: i % 3 === 0 ? 'phone' : 'web' })
        if (i === 0) setBookingStatus(b.id, 'seen')
        if (i === 1 || i === 2) setBookingStatus(b.id, 'arrived')
      } catch { /* দিন পূর্ণ হলে বাদ */ }
    })
    setTick((t) => t + 1)
  }
  const total = rows.filter((r) => r.status !== 'cancelled').length
  const cur = rows.find((r) => r.status === 'arrived') || rows.find((r) => r.status === 'booked')

  return (
    <div className="dash" style={themeStyle(site.theme)}>
      <aside className="dash-side">
        <Link to="/" className="brand light"><Logo size={30} /><span className="brand-text">{PLATFORM_NAME}</span></Link>
        <nav className="side-nav">
          <span className="side-label">চেম্বার</span>
          <span className="side-item on"><Icon name="list" size={18} />আজকের সিরিয়াল</span>
          <button className="side-item" onClick={() => setAdding(true)}><Icon name="plus" size={18} />ফোনের সিরিয়াল যোগ</button>
          <Link className="side-item" to={'/s/' + site.slug}><Icon name="hash" size={18} />রোগীর লাইভ পাতা</Link>
          <Link className="side-item" to={siteLink}><Icon name="external" size={18} />আমার সাইট</Link>
          <span className="side-label">শীঘ্রই</span>
          <span className="side-item soon"><Icon name="users" size={18} />রোগীর তালিকা</span>
          <span className="side-item soon"><Icon name="trend" size={18} />রিপোর্ট</span>
          <span className="side-item soon"><Icon name="settings" size={18} />সেটিংস</span>
        </nav>
        <div className="side-foot">
          <Avatar name={site.name} photo={site.photo} size={36} />
          <span><b>{site.name}</b><small>মালিক · ডেমো</small></span>
        </div>
      </aside>

      <div className="dash-body">
        <DemoBanner />
        <header className="dash-top">
          <div>
            <div className="dash-kicker">ড্যাশবোর্ড</div>
            <h1>{fmtDate(date)}</h1>
          </div>
          <div className="dash-top-actions">
            <Link className="btn ghost btn-sm" to={siteLink}><Icon name="external" size={16} /><span className="hide-xs">সাইট দেখুন</span></Link>
            <button className="btn btn-sm" onClick={() => setAdding(true)}><Icon name="plus" size={16} />ফোনের সিরিয়াল</button>
          </div>
        </header>

        <main className="dash-main">
          <div className="dash-toolbar">
            <div className="date-nav">
              <button className="icon-btn" onClick={() => setDate(shift(date, -1))} aria-label="আগের দিন"><Icon name="chevron-left" size={18} /></button>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value || today())} />
              <button className="icon-btn" onClick={() => setDate(shift(date, 1))} aria-label="পরের দিন"><Icon name="chevron-right" size={18} /></button>
              {date !== today() && <button className="btn ghost btn-sm" onClick={() => setDate(today())}>আজ</button>}
            </div>
            {slots.length > 1 && (
              <select value={slotId} onChange={(e) => setSlotId(e.target.value)}>
                <option value="">{site.kind === 'doctor' ? 'সব চেম্বার' : 'সব ডাক্তার'}</option>
                {slots.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            )}
            <div className="search-box sm">
              <Icon name="search" size={17} />
              <input placeholder="নাম, নম্বর বা কোড" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>

          <div className="stats">
            <div className="stat"><span className="stat-ic s1"><Icon name="calendar-check" size={20} /></span><div><b>{bn(total)}</b><small>মোট সিরিয়াল</small></div></div>
            <div className="stat"><span className="stat-ic s2"><Icon name="clock" size={20} /></span><div><b>{bn(count('arrived'))}</b><small>অপেক্ষায়</small></div></div>
            <div className="stat"><span className="stat-ic s3"><Icon name="check" size={20} /></span><div><b>{bn(count('seen'))}</b><small>দেখা শেষ</small></div></div>
            <div className="stat"><span className="stat-ic s4"><Icon name="x" size={20} /></span><div><b>{bn(count('noshow'))}</b><small>আসেননি</small></div></div>
          </div>

          {cur && (
            <div className="now-card">
              <div className="now-left">
                <span className="now-num">{bn(cur.serial)}</span>
                <div>
                  <div className="now-label">এখন ডাকুন</div>
                  <div className="now-name">{cur.name}</div>
                  <small>রোগীরা "আমার সিরিয়াল" পাতায় এই নম্বর চলতে দেখবেন</small>
                </div>
              </div>
              <button className="btn btn-lg light" onClick={() => act(cur.id, 'seen')}>দেখা শেষ, পরের জন<Icon name="arrow-right" size={18} /></button>
            </div>
          )}

          <div className="queue-card">
            <div className="queue-head">
              <b>সিরিয়ালের তালিকা</b>
              <span className="muted small">{bn(shown.length)} জন</span>
            </div>
            {shown.length === 0 ? (
              <div className="empty-state">
                <span className="empty-ic"><Icon name="clipboard" size={26} /></span>
                <b>এই দিনে কোনো সিরিয়াল নেই</b>
                <p className="muted">রোগী সাইট থেকে সিরিয়াল নিলে এখানে সাথে সাথে দেখা যাবে।</p>
                <div className="hero-ctas center-row">
                  {site.sample && openSlot && <button className="btn" onClick={addDemo}><Icon name="users" size={17} />নমুনা রোগী দিয়ে দেখুন</button>}
                  <Link className="btn ghost" to={siteLink}>সাইট থেকে সিরিয়াল নিন</Link>
                </div>
              </div>
            ) : (
              <div className="queue">
                {shown.map((r) => (
                  <div className={'queue-row ' + (r.status === 'cancelled' ? 'faded' : '') + (cur && r.id === cur.id ? ' current' : '')} key={r.id}>
                    <div className="q-serial">{bn(r.serial)}</div>
                    <div className="grow q-info">
                      <div className="q-name"><b>{r.name}</b><span className={'status ' + STATUS[r.status].cls}>{STATUS[r.status].label}</span></div>
                      <div className="q-meta">
                        <span><Icon name="phone" size={13} />{bn(r.phone)}</span>
                        {r.age ? <span>{bn(r.age)} বছর</span> : null}
                        <span>{r.patientType === 'old' ? 'পুরনো' : 'নতুন'}</span>
                        <span>{r.source === 'phone' ? 'ফোনে' : 'অনলাইনে'}</span>
                        <span>কোড {r.code}</span>
                        {slots.length > 1 && !slotId ? <span>{slotName(r.slotId)}</span> : null}
                      </div>
                    </div>
                    <div className="q-actions">
                      {r.status === 'booked' && <>
                        <button className="btn btn-sm" onClick={() => act(r.id, 'arrived')}>এসেছেন</button>
                        <button className="btn ghost btn-sm" onClick={() => act(r.id, 'noshow')}>আসেননি</button>
                      </>}
                      {r.status === 'arrived' && <button className="btn btn-sm" onClick={() => act(r.id, 'seen')}>দেখা শেষ</button>}
                      {['booked', 'arrived'].includes(r.status) && <button className="btn ghost btn-sm danger" onClick={() => act(r.id, 'cancelled')}>বাতিল</button>}
                      {['seen', 'noshow', 'cancelled'].includes(r.status) && <button className="btn ghost btn-sm" onClick={() => act(r.id, 'booked')}>আগের অবস্থায়</button>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dash-grid2">
            <section className="panel">
              <h3><Icon name="clock" size={18} />সময়সূচি</h3>
              <ul className="sched">
                {slots.map((s) => <li key={s.id}><b>{s.name}</b><span>{fmtDays(s.days)} · {fmtRange(s.start, s.end)} · দিনে সর্বোচ্চ {bn(s.dailyLimit || '∞')} জন</span></li>)}
              </ul>
            </section>
            <section className="panel note">
              <h3><Icon name="info" size={18} />ডেমো সম্পর্কে</h3>
              <p>এখানে কোনো লগইন নেই, আর তালিকা শুধু এই ব্রাউজারের সিরিয়াল দেখায়। আসল সংস্করণে মালিক ও সহকারীর আলাদা লগইন থাকবে।</p>
            </section>
          </div>
        </main>
      </div>

      {adding && (
        <Modal title="ফোনে আসা সিরিয়াল যোগ" onClose={() => { setAdding(false); setTick((t) => t + 1) }}>
          <BookingForm site={site} source="phone" onClose={() => { setAdding(false); setTick((t) => t + 1) }} />
        </Modal>
      )}
    </div>
  )
}
