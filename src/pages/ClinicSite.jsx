import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite } from '../store.js'
import { bn, fmtDays, fmtRange } from '../utils.js'
import Avatar from '../components/Avatar.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import { DemoBanner, PoweredBy } from '../components/Layout.jsx'
import { themeStyle, darkHero } from '../components/ThemeVars.jsx'
import NotFound from './NotFound.jsx'

export default function ClinicSite() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [booking, setBooking] = useState(null)
  if (!site || site.kind !== 'clinic') return <NotFound text="এই ক্লিনিকের সাইট পাওয়া যায়নি।" />
  const tel = 'tel:' + String(site.phone || '').replace(/\D/g, '')

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <b>{site.name}</b>
          <nav className="nav">
            <a href="#doctors">ডাক্তার</a>
            <a href="#services">সেবা ও দাম</a>
            <a href="#contact">যোগাযোগ</a>
          </nav>
        </div>
      </header>

      <section className={'doc-hero clinic' + (darkHero(site.theme) ? ' dark' : '')}>
        <div className="container">
          {site.sample && <span className="tag">নমুনা ক্লিনিক</span>}
          <h1>{site.name}</h1>
          {site.tagline && <p className="lead">{site.tagline}</p>}
          <div className="muted-on-hero">{site.address} · {site.hours}</div>
          <div className="row-gap">
            <button className="btn btn-lg" onClick={() => setBooking('any')}>ডাক্তারের সিরিয়াল নিন</button>
            {site.phone && <a className="btn btn-lg ghost" href={tel}>কল করুন {bn(site.phone)}</a>}
          </div>
        </div>
      </section>

      <main className="container doc-main">
        <section className="block" id="doctors">
          <h2>আমাদের ডাক্তার</h2>
          <div className="chambers">
            {site.doctors.map((d) => (
              <div className="card doctor-row" key={d.id}>
                <Avatar name={d.name} size={64} />
                <div className="grow">
                  <h3>{d.name}</h3>
                  <div className="muted small">{d.degrees}</div>
                  <div><b>{d.specialty}</b></div>
                  <div className="small">{fmtDays(d.days)} · {fmtRange(d.start, d.end)}{d.fee ? ` · ফি ৳${bn(d.fee)}` : ''}</div>
                </div>
                <button className="btn" onClick={() => setBooking(d.id)}>সিরিয়াল</button>
              </div>
            ))}
          </div>
        </section>

        {site.services?.length > 0 && (
          <section className="block" id="services">
            <h2>পরীক্ষা ও সেবার দাম</h2>
            <table className="price-table">
              <tbody>
                {site.services.map((s) => (<tr key={s.name}><td>{s.name}</td><td className="num">৳{bn(s.price)}</td></tr>))}
              </tbody>
            </table>
          </section>
        )}

        {site.about && (
          <section className="block"><h2>আমাদের সম্পর্কে</h2><p>{site.about}</p></section>
        )}

        <section className="block" id="contact">
          <h2>যোগাযোগ</h2>
          <p>{site.address}<br />{site.hours}<br />ফোন: <a href={tel}>{bn(site.phone)}</a></p>
          <a className="btn ghost" target="_blank" rel="noreferrer"
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.name + ', ' + site.address)}>ম্যাপে দেখুন</a>
        </section>

        <p className="muted small"><Link to={'/dashboard/' + site.slug}>রিসেপশন ড্যাশবোর্ড</Link></p>
      </main>

      <div className="sticky-book">
        <button className="btn btn-lg block" onClick={() => setBooking('any')}>সিরিয়াল নিন</button>
      </div>
      <PoweredBy />

      {booking && (
        <Modal title={'সিরিয়াল: ' + site.name} onClose={() => setBooking(null)}>
          <BookingForm site={site} slotId={booking === 'any' ? undefined : booking} onClose={() => setBooking(null)} />
        </Modal>
      )}
    </div>
  )
}
