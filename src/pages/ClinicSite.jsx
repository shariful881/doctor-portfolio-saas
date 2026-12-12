import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, availability } from '../store.js'
import { bn, fmtDays, fmtRange } from '../utils.js'
import Avatar from '../components/Avatar.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import { DemoBanner, PoweredBy } from '../components/Layout.jsx'
import { themeStyle, darkHero } from '../components/ThemeVars.jsx'
import { Stars, Reviews, Faqs, StickyBar, tel, mapUrl, Jump } from '../components/Bits.jsx'
import { ChamberStatus } from './DoctorSite.jsx'
import NotFound from './NotFound.jsx'

export default function ClinicSite() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [booking, setBooking] = useState(null)
  const [dept, setDept] = useState('')
  const [todayOnly, setTodayOnly] = useState(false)
  const [tq, setTq] = useState('')
  if (!site || site.kind !== 'clinic') return <NotFound text="এই ক্লিনিকের সাইট পাওয়া যায়নি।" />
  const open = (id) => setBooking(id || 'any')
  const depts = [...new Set(site.doctors.map((d) => d.dept || d.specialty))]
  const doctors = site.doctors.filter((d) =>
    (!dept || (d.dept || d.specialty) === dept) && (!todayOnly || availability(d)?.daysAhead === 0))
  const services = (site.services || []).filter((s) => !tq.trim() || s.name.toLowerCase().includes(tq.trim().toLowerCase()))
  const groups = [...new Set(services.map((s) => s.group || 'সেবা'))]

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <Jump to="top" className="tenant-name">{site.name}</Jump>
          <nav className="nav hide-sm">
            <Jump to="doctors">ডাক্তার</Jump>
            <Jump to="tests">পরীক্ষার দাম</Jump>
            <Jump to="contact">যোগাযোগ</Jump>
            <Link to={'/s/' + site.slug}>আমার সিরিয়াল</Link>
          </nav>
          <button className="btn small-btn" onClick={() => open()}>সিরিয়াল নিন</button>
        </div>
      </header>

      <section id="top" className={'doc-hero clinic' + (darkHero(site.theme) ? ' dark' : '')}>
        <div className="container">
          {site.sample && <span className="tag">নমুনা ক্লিনিক</span>}
          <h1>{site.name}</h1>
          {site.tagline && <p className="lead">{site.tagline}</p>}
          <div className="hero-meta">📍 {site.address} · 🕘 {site.hours}</div>
          {site.rating ? <div className="hero-rating"><Stars value={site.rating} count={site.ratingCount} /></div> : null}
          <div className="quick-actions">
            <button className="qa" onClick={() => open()}><span>🩺</span>ডাক্তারের সিরিয়াল</button>
            <Jump to="tests" className="qa"><span>🧪</span>পরীক্ষার দাম</Jump>
            <Link className="qa" to={'/s/' + site.slug}><span>🔢</span>আমার সিরিয়াল</Link>
            {site.emergencyPhone ? <a className="qa urgent" href={tel(site.emergencyPhone)}><span>🚑</span>জরুরি কল</a>
              : <a className="qa" href={tel(site.phone)}><span>📞</span>কল করুন</a>}
          </div>
        </div>
      </section>

      <main className="container doc-main wide">
        {site.highlights?.length > 0 && (
          <div className="highlights">{site.highlights.map((h) => <span key={h}>✓ {h}</span>)}</div>
        )}

        <section className="block" id="doctors">
          <div className="section-head">
            <h2>আমাদের ডাক্তার</h2>
            <label className="toggle"><input type="checkbox" checked={todayOnly} onChange={(e) => setTodayOnly(e.target.checked)} /> শুধু আজ যাঁরা বসছেন</label>
          </div>
          <div className="filter-chips">
            <button className={!dept ? 'on' : ''} onClick={() => setDept('')}>সব বিভাগ</button>
            {depts.map((d) => <button key={d} className={dept === d ? 'on' : ''} onClick={() => setDept(d)}>{d}</button>)}
          </div>
          <div className="doctor-grid">
            {doctors.map((d) => (
              <article className="card doctor-card" key={d.id}>
                <div className="doctor-card-top">
                  <Avatar name={d.name} size={60} />
                  <div className="grow">
                    <h3>{d.name}</h3>
                    <div className="muted small">{d.degrees}</div>
                    <div className="specialty-text">{d.specialty}</div>
                  </div>
                </div>
                <ChamberStatus site={site} slot={d} />
                <div className="small">🗓️ {fmtDays(d.days)} · {fmtRange(d.start, d.end)}</div>
                <div className="small">{d.fee ? `💳 ফি ৳${bn(d.fee)}` : ''}{d.room ? ` · কক্ষ ${d.room}` : ''}</div>
                <button className="btn block" onClick={() => open(d.id)}>সিরিয়াল নিন</button>
              </article>
            ))}
          </div>
          {doctors.length === 0 && <p className="muted">এই বাছাইয়ে আজ কোনো ডাক্তার বসছেন না।</p>}
        </section>

        {site.services?.length > 0 && (
          <section className="block" id="tests">
            <div className="section-head">
              <h2>পরীক্ষা ও সেবার দাম</h2>
              <input className="search small-search" placeholder="পরীক্ষার নাম খুঁজুন" value={tq} onChange={(e) => setTq(e.target.value)} />
            </div>
            {groups.map((g) => (
              <div key={g} className="price-group">
                <h3>{g}</h3>
                <table className="price-table">
                  <tbody>
                    {services.filter((s) => (s.group || 'সেবা') === g).map((s) => (
                      <tr key={s.name}><td>{s.name}{s.time ? <span className="muted small"> · রিপোর্ট {s.time}</span> : null}</td><td className="num">৳{bn(s.price.toLocaleString('en-US'))}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
            {services.length === 0 && <p className="muted">এই নামে কোনো পরীক্ষা পাওয়া যায়নি। রিসেপশনে ফোন করে জেনে নিন।</p>}
          </section>
        )}

        {site.reviews?.length > 0 && (
          <section className="block"><h2>রোগীর মত</h2><Reviews items={site.reviews} /></section>
        )}

        <div className="two-col">
          {site.faqs?.length > 0 && (
            <section className="block"><h2>প্রশ্নোত্তর</h2><Faqs items={site.faqs} /></section>
          )}
          <section className="block" id="contact">
            <h2>যোগাযোগ</h2>
            <div className="card contact-card">
              {site.about && <p>{site.about}</p>}
              <p>📍 {site.address}<br />🕘 {site.hours}<br />📞 <a href={tel(site.phone)}>{bn(site.phone)}</a>
                {site.emergencyPhone ? <><br />🚑 জরুরি: <a href={tel(site.emergencyPhone)}>{bn(site.emergencyPhone)}</a></> : null}</p>
              <a className="btn ghost" target="_blank" rel="noreferrer" href={mapUrl(site.name + ', ' + site.address)}>ম্যাপে দেখুন</a>
            </div>
          </section>
        </div>

        <p className="muted small"><Link to={'/dashboard/' + site.slug}>রিসেপশন ড্যাশবোর্ড</Link></p>
      </main>

      <StickyBar onBook={() => open()} phone={site.phone} />
      <PoweredBy />

      {booking && (
        <Modal title={'সিরিয়াল: ' + site.name} onClose={() => setBooking(null)}>
          <BookingForm site={site} slotId={booking === 'any' ? undefined : booking} onClose={() => setBooking(null)} />
        </Modal>
      )}
    </div>
  )
}
