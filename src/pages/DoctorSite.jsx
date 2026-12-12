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

const tel = (p) => 'tel:' + String(p).replace(/\D/g, '')
const wa = (p) => 'https://wa.me/88' + String(p).replace(/\D/g, '').replace(/^88/, '')

export default function DoctorSite() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [booking, setBooking] = useState(null) // chamber id বা 'any'
  if (!site || site.kind !== 'doctor') return <NotFound text="এই ডাক্তারের সাইট পাওয়া যায়নি।" />

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <b>{site.name}</b>
          <button className="btn small-btn" onClick={() => setBooking('any')}>সিরিয়াল নিন</button>
        </div>
      </header>

      <section className={'doc-hero' + (darkHero(site.theme) ? ' dark' : '')}>
        <div className="container doc-hero-grid">
          <Avatar name={site.name} photo={site.photo} size={132} />
          <div>
            {site.sample && <span className="tag">নমুনা প্রোফাইল</span>}
            <h1>{site.name}</h1>
            <div className="degrees">{site.degrees}</div>
            <div className="designation">{site.designation}</div>
            {site.workplace && <div className="workplace">{site.workplace}</div>}
            <div className="badges">
              {site.specialty && <span className="badge">{site.specialty}</span>}
              {site.experienceYears ? <span className="badge">{bn(site.experienceYears)} বছরের অভিজ্ঞতা</span> : null}
              {site.bmdc && <span className="badge">BMDC: {site.bmdc}{site.verified ? ' ✓' : ''}</span>}
            </div>
            <div className="row-gap">
              <button className="btn btn-lg" onClick={() => setBooking('any')}>অনলাইনে সিরিয়াল নিন</button>
              {site.phone && <a className="btn btn-lg ghost" href={tel(site.phone)}>কল করুন</a>}
              {site.whatsapp && <a className="btn btn-lg ghost" href={wa(site.whatsapp)} target="_blank" rel="noreferrer">WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>

      <main className="container doc-main">
        <section className="block">
          <h2>চেম্বার ও সময়সূচি</h2>
          <div className="chambers">
            {site.chambers.map((c) => (
              <div className="card chamber" key={c.id}>
                <h3>{c.name}</h3>
                <div className="muted">{c.address}</div>
                <dl className="kv">
                  <dt>দিন</dt><dd>{fmtDays(c.days)}</dd>
                  <dt>সময়</dt><dd>{fmtRange(c.start, c.end)}</dd>
                  {c.fee ? (<><dt>ফি</dt><dd>নতুন ৳{bn(c.fee)}{c.oldFee ? `, পুরনো ৳${bn(c.oldFee)}` : ''}</dd></>) : null}
                  {c.serialPhone && (<><dt>সিরিয়াল</dt><dd><a href={tel(c.serialPhone)}>{bn(c.serialPhone)}</a></dd></>)}
                </dl>
                <div className="row-gap">
                  <button className="btn" onClick={() => setBooking(c.id)}>এই চেম্বারে সিরিয়াল</button>
                  {c.address && (
                    <a className="btn ghost" target="_blank" rel="noreferrer"
                      href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.name + ', ' + c.address)}>ম্যাপ</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {site.about && (
          <section className="block">
            <h2>পরিচিতি</h2>
            <p>{site.about}</p>
          </section>
        )}

        {site.treats?.length > 0 && (
          <section className="block">
            <h2>যেসব সমস্যার চিকিৎসা করেন</h2>
            <div className="chips">{site.treats.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
          </section>
        )}

        {!site.sample && (
          <p className="muted small">এটি আপনার সাইট? <Link to={'/dashboard/' + site.slug}>ড্যাশবোর্ডে যান</Link></p>
        )}
        {site.sample && (
          <p className="muted small">নমুনা সাইটের <Link to={'/dashboard/' + site.slug}>ড্যাশবোর্ড দেখুন</Link></p>
        )}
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
