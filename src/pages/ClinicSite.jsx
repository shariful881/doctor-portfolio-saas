import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, availability } from '../store.js'
import { bn, fmtDays, fmtRange } from '../utils.js'
import Avatar from '../components/Avatar.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import { DemoBanner, TenantFooter } from '../components/Layout.jsx'
import { themeStyle, darkHero } from '../components/ThemeVars.jsx'
import { Stars, Reviews, Faqs, StickyBar, tel, mapUrl, Jump } from '../components/Bits.jsx'
import { ChamberStatus } from './DoctorSite.jsx'
import NotFound from './NotFound.jsx'

const HL_ICON = ['flask', 'female', 'wheelchair', 'car', 'shield', 'clock']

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
  const todays = site.doctors.filter((d) => availability(d)?.daysAhead === 0)

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <Jump to="top" className="tenant-id">
            <span className="tenant-logo"><Icon name="hospital" size={20} /></span>
            <span><b>{site.name}</b><small>{site.address}</small></span>
          </Jump>
          <nav className="tenant-nav hide-sm">
            <Jump to="doctors">ডাক্তার</Jump>
            <Jump to="tests">পরীক্ষার দাম</Jump>
            <Jump to="contact">যোগাযোগ</Jump>
            <Link to={'/s/' + site.slug}>আমার সিরিয়াল</Link>
          </nav>
          <button className="btn btn-sm hide-sm" onClick={() => open()}><Icon name="calendar-check" size={16} />সিরিয়াল নিন</button>
        </div>
      </header>

      <section id="top" className={'doc-hero clinic-hero' + (darkHero(site.theme) ? ' dark' : '')}>
        <div className="hero-pattern" aria-hidden />
        <div className="container clinic-hero-grid">
          <div>
            {site.sample && <span className="photo-tag inline">ডেমো ক্লিনিক</span>}
            <h1>{site.name}</h1>
            {site.tagline && <p className="lead">{site.tagline}</p>}
            <div className="hero-meta">
              <span><Icon name="pin" size={16} />{site.address}</span>
              <span><Icon name="clock" size={16} />{site.hours}</span>
            </div>
            {site.rating ? <div className="hero-rating"><Stars value={site.rating} count={site.ratingCount} /></div> : null}
            <div className="quick-actions">
              <button className="qa" onClick={() => open()}><span className="qa-ic"><Icon name="stethoscope" size={22} /></span>ডাক্তারের সিরিয়াল</button>
              <Jump to="tests" className="qa"><span className="qa-ic"><Icon name="flask" size={22} /></span>পরীক্ষার দাম</Jump>
              <Link className="qa" to={'/s/' + site.slug}><span className="qa-ic"><Icon name="hash" size={22} /></span>আমার সিরিয়াল</Link>
              {site.emergencyPhone ? <a className="qa urgent" href={tel(site.emergencyPhone)}><span className="qa-ic"><Icon name="siren" size={22} /></span>জরুরি কল</a>
                : <a className="qa" href={tel(site.phone)}><span className="qa-ic"><Icon name="phone" size={22} /></span>কল করুন</a>}
            </div>
          </div>
          <div className="today-card hide-sm">
            <div className="today-head"><Icon name="calendar" size={18} />আজ যাঁরা বসছেন</div>
            {todays.length === 0 && <p className="muted small">আজ কোনো ডাক্তার বসছেন না।</p>}
            {todays.map((d) => (
              <button className="today-row" key={d.id} onClick={() => open(d.id)}>
                <Avatar name={d.name} photo={d.photo} size={44} />
                <span className="grow"><b>{d.name}</b><small>{d.specialty} · {fmtRange(d.start, d.end)}</small></span>
                <Icon name="chevron-right" size={18} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="container doc-main wide">
        {site.highlights?.length > 0 && (
          <div className="highlights">
            {site.highlights.map((h, i) => <span key={h}><span className="hl-ic"><Icon name={HL_ICON[i % HL_ICON.length]} size={18} /></span>{h}</span>)}
          </div>
        )}

        <section className="block" id="doctors">
          <div className="section-head">
            <h2 className="block-title"><span className="bt-icon"><Icon name="stethoscope" size={18} /></span>আমাদের ডাক্তার</h2>
            <label className="switch"><input type="checkbox" checked={todayOnly} onChange={(e) => setTodayOnly(e.target.checked)} /><span className="switch-ui" />শুধু আজ যাঁরা বসছেন</label>
          </div>
          <div className="filter-chips">
            <button className={!dept ? 'on' : ''} onClick={() => setDept('')}>সব বিভাগ</button>
            {depts.map((d) => <button key={d} className={dept === d ? 'on' : ''} onClick={() => setDept(d)}>{d}</button>)}
          </div>
          <div className="doctor-grid">
            {doctors.map((d) => (
              <article className="doctor-card" key={d.id}>
                <div className="doctor-card-top">
                  <Avatar name={d.name} photo={d.photo} size={72} square />
                  <div className="grow">
                    <h3>{d.name}</h3>
                    <div className="specialty-text">{d.specialty}</div>
                    <div className="muted small">{d.degrees}</div>
                  </div>
                </div>
                <ChamberStatus site={site} slot={d} />
                <ul className="chamber-info compact">
                  <li><Icon name="calendar" size={16} /><span>{fmtDays(d.days)}</span></li>
                  <li><Icon name="clock" size={16} /><span>{fmtRange(d.start, d.end)}</span></li>
                  <li><Icon name="wallet" size={16} /><span>{d.fee ? `ফি ৳${bn(d.fee)}` : 'ফি রিসেপশনে'}{d.room ? ` · কক্ষ ${d.room}` : ''}</span></li>
                </ul>
                <div className="doctor-actions">
                  <button className="btn grow" onClick={() => open(d.id)}>সিরিয়াল নিন</button>
                  {d.profile && <Link className="btn ghost" to={'/d/' + d.profile}>প্রোফাইল</Link>}
                </div>
              </article>
            ))}
          </div>
          {doctors.length === 0 && <div className="empty-state"><span className="empty-ic"><Icon name="calendar" size={24} /></span><b>আজ এই বিভাগে কেউ বসছেন না</b><p className="muted">অন্য দিন দেখুন বা সব বিভাগ বেছে নিন।</p></div>}
        </section>

        {site.services?.length > 0 && (
          <section className="block" id="tests">
            <div className="section-head">
              <h2 className="block-title"><span className="bt-icon"><Icon name="flask" size={18} /></span>পরীক্ষা ও সেবার দাম</h2>
              <div className="search-box sm">
                <Icon name="search" size={18} />
                <input placeholder="পরীক্ষার নাম খুঁজুন" value={tq} onChange={(e) => setTq(e.target.value)} />
              </div>
            </div>
            <div className="price-groups">
              {groups.map((g) => (
                <div key={g} className="price-card">
                  <div className="price-card-head">{g}</div>
                  {services.filter((s) => (s.group || 'সেবা') === g).map((s) => (
                    <div className="price-row" key={s.name}>
                      <span><b>{s.name}</b>{s.time ? <small><Icon name="clock" size={13} />রিপোর্ট {s.time}</small> : null}</span>
                      <span className="price">৳{bn(s.price.toLocaleString('en-US'))}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            {services.length === 0 && <p className="muted">এই নামে কোনো পরীক্ষা পাওয়া যায়নি। রিসেপশনে ফোন করে জেনে নিন।</p>}
          </section>
        )}

        {site.reviews?.length > 0 && (
          <section className="block"><h2 className="block-title"><span className="bt-icon"><Icon name="chat" size={18} /></span>রোগীর মত</h2><Reviews items={site.reviews} /></section>
        )}

        <div className="two-col">
          {site.faqs?.length > 0 && (
            <section className="block"><h2 className="block-title"><span className="bt-icon"><Icon name="info" size={18} /></span>প্রশ্নোত্তর</h2><Faqs items={site.faqs} /></section>
          )}
          <section className="block" id="contact">
            <h2 className="block-title"><span className="bt-icon"><Icon name="phone" size={18} /></span>যোগাযোগ</h2>
            <div className="contact-card">
              {site.about && <p>{site.about}</p>}
              <ul className="chamber-info">
                <li><Icon name="pin" size={17} /><span>{site.address}</span></li>
                <li><Icon name="clock" size={17} /><span>{site.hours}</span></li>
                <li><Icon name="phone" size={17} /><a href={tel(site.phone)}>{bn(site.phone)}</a></li>
                {site.emergencyPhone ? <li className="urgent-line"><Icon name="siren" size={17} /><span>জরুরি: <a href={tel(site.emergencyPhone)}>{bn(site.emergencyPhone)}</a></span></li> : null}
              </ul>
              <a className="btn ghost" target="_blank" rel="noreferrer" href={mapUrl(site.name + ', ' + site.address)}><Icon name="pin" size={16} />ম্যাপে দেখুন</a>
            </div>
          </section>
        </div>
        {site.demo && <p className="demo-note"><Icon name="info" size={16} />এটা একটা ডেমো ক্লিনিক। ডাক্তারদের নাম, ছবি (AI দিয়ে বানানো), দাম আর নম্বর কাল্পনিক।</p>}
      </main>

      <StickyBar onBook={() => open()} phone={site.phone} />
      <TenantFooter site={site} places={[site.address, site.hours]} />

      {booking && (
        <Modal title={'সিরিয়াল: ' + site.name} onClose={() => setBooking(null)}>
          <BookingForm site={site} slotId={booking === 'any' ? undefined : booking} onClose={() => setBooking(null)} />
        </Modal>
      )}
    </div>
  )
}
