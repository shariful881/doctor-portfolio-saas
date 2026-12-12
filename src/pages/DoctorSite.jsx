import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, countActive, availability, nowServing } from '../store.js'
import { bn, fmtDays, fmtRange, fmtDate, today } from '../utils.js'
import Avatar from '../components/Avatar.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import { DemoBanner, PoweredBy } from '../components/Layout.jsx'
import { themeStyle, darkHero } from '../components/ThemeVars.jsx'
import { Stars, Reviews, Faqs, StickyBar, tel, wa, mapUrl, Jump } from '../components/Bits.jsx'
import NotFound from './NotFound.jsx'

export function ChamberStatus({ site, slot }) {
  const av = availability(slot)
  if (!av) return <span className="status-chip off">সামনের সপ্তাহে বসছেন না</span>
  const used = countActive(site.slug, slot.id, av.date)
  const left = slot.dailyLimit ? slot.dailyLimit - used : null
  const live = nowServing(site, slot, av.date)
  if (av.daysAhead === 0) {
    return (
      <span className="status-chip on">
        <i className="dot" />আজ বসছেন{live?.state === 'running' ? ` · এখন ${bn(live.number)} নম্বর চলছে` : ''}{left !== null ? ` · ${bn(Math.max(left, 0))}টা সিরিয়াল খালি` : ''}
      </span>
    )
  }
  return <span className="status-chip">পরের দিন: {av.daysAhead === 1 ? 'আগামীকাল' : fmtDate(av.date)}</span>
}

export default function DoctorSite() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [booking, setBooking] = useState(null)
  if (!site || site.kind !== 'doctor') return <NotFound text="এই ডাক্তারের সাইট পাওয়া যায়নি।" />
  const dark = darkHero(site.theme)
  const open = (id) => setBooking(id || 'any')

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <Jump to="top" className="tenant-name">{site.name}</Jump>
          <nav className="nav hide-sm">
            <Jump to="chambers">চেম্বার</Jump>
            <Jump to="about">পরিচিতি</Jump>
            {site.reviews?.length ? <Jump to="reviews">রোগীর মত</Jump> : null}
            <Link to={'/s/' + site.slug}>আমার সিরিয়াল</Link>
          </nav>
          <button className="btn small-btn" onClick={() => open()}>সিরিয়াল নিন</button>
        </div>
      </header>

      <section id="top" className={'doc-hero' + (dark ? ' dark' : '')}>
        <div className="container doc-hero-grid">
          <Avatar name={site.name} photo={site.photo} size={128} />
          <div className="doc-hero-text">
            {site.sample && <span className="tag">{site.demo ? 'ডেমো প্রোফাইল' : 'নমুনা প্রোফাইল'}</span>}
            <h1>{site.name}</h1>
            <div className="degrees">{site.degrees}</div>
            <div className="specialty-line">{site.specialty}{site.designation && site.designation !== site.specialty ? ` · ${site.designation}` : ''}</div>
            {site.workplace && <div className="workplace">{site.workplace}</div>}
            {site.rating ? <div className="hero-rating"><Stars value={site.rating} count={site.ratingCount} /></div> : null}
            <div className="trust-row">
              {site.bmdc && <span className="trust">🪪 BMDC রেজি. {site.bmdc}{site.verified ? ' ✓ যাচাই করা' : ''}</span>}
              {site.experienceYears ? <span className="trust">🩺 {bn(site.experienceYears)} বছরের অভিজ্ঞতা</span> : null}
              {site.languages && <span className="trust">🗣️ {site.languages}</span>}
            </div>
            <div className="row-gap hide-sm">
              <button className="btn btn-lg" onClick={() => open()}>অনলাইনে সিরিয়াল নিন</button>
              {site.phone && <a className="btn btn-lg ghost" href={tel(site.phone)}>কল করুন</a>}
              {site.whatsapp && <a className="btn btn-lg ghost" href={wa(site.whatsapp)} target="_blank" rel="noreferrer">WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>

      <div className="container doc-layout">
        <main className="doc-main">
          {site.treats?.length > 0 && (
            <section className="block first">
              <h2>যেসব সমস্যায় দেখান</h2>
              {site.forWhom && <p className="muted">রোগী: {site.forWhom}</p>}
              <div className="chips">{site.treats.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </section>
          )}

          <section className="block" id="chambers">
            <h2>চেম্বার ও সময়সূচি</h2>
            <div className="chambers">
              {site.chambers.map((c) => (
                <article className="card chamber" key={c.id}>
                  <div className="chamber-head">
                    <div>
                      <h3>{c.name}</h3>
                      <div className="muted small">📍 {c.address}{c.room ? ` · ${c.room}` : ''}</div>
                    </div>
                  </div>
                  <ChamberStatus site={site} slot={c} />
                  <dl className="kv">
                    <dt>দিন</dt><dd>{fmtDays(c.days)}</dd>
                    <dt>সময়</dt><dd>{fmtRange(c.start, c.end)}</dd>
                    {c.fee ? (<><dt>ফি</dt><dd>নতুন ৳{bn(c.fee)}{c.oldFee ? ` · রিপোর্ট দেখাতে ৳${bn(c.oldFee)}` : ''}</dd></>) : null}
                    {c.serialPhone && (<><dt>সিরিয়াল ফোন</dt><dd><a href={tel(c.serialPhone)}>{bn(c.serialPhone)}</a></dd></>)}
                  </dl>
                  <div className="row-gap">
                    <button className="btn" onClick={() => open(c.id)}>এই চেম্বারে সিরিয়াল</button>
                    <a className="btn ghost" target="_blank" rel="noreferrer" href={mapUrl(c.name + ', ' + c.address)}>ম্যাপ</a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="block" id="about">
            <h2>পরিচিতি</h2>
            {site.about && <p>{site.about}</p>}
            {site.education?.length > 0 && (
              <ul className="timeline">
                {site.education.map((e) => (<li key={e.title}><b>{e.title}</b><span className="muted small">{e.place}</span></li>))}
              </ul>
            )}
            {site.patientsSeen ? (
              <div className="stat-row">
                <div><b>{bn(site.patientsSeen.toLocaleString('en-US'))}+</b><span>রোগী দেখেছেন</span></div>
                {site.experienceYears ? <div><b>{bn(site.experienceYears)}</b><span>বছরের অভিজ্ঞতা</span></div> : null}
                <div><b>{bn(site.chambers.length)}</b><span>চেম্বার</span></div>
              </div>
            ) : null}
          </section>

          {site.reviews?.length > 0 && (
            <section className="block" id="reviews">
              <h2>রোগীর মত</h2>
              <Reviews items={site.reviews} />
            </section>
          )}

          {site.faqs?.length > 0 && (
            <section className="block">
              <h2>প্রায়ই জিজ্ঞেস করা প্রশ্ন</h2>
              <Faqs items={site.faqs} />
            </section>
          )}

          {site.demo && <p className="demo-note">এটা একটা ডেমো সাইট। ডাক্তারের নাম, ছবি (AI দিয়ে বানানো), প্রতিষ্ঠান, রিভিউ আর ফোন নম্বর সবই কাল্পনিক, শুধু দেখানোর জন্য।</p>}
          <p className="muted small">
            আগে সিরিয়াল নিয়েছেন? <Link to={'/s/' + site.slug}>আমার সিরিয়াল দেখুন</Link> ·{' '}
            {site.sample ? 'ডেমো সাইটের ' : 'আপনার সাইট? '}<Link to={'/dashboard/' + site.slug}>ড্যাশবোর্ড</Link>
          </p>
        </main>

        <aside className="book-aside">
          <div className="card book-card">
            <h3>অনলাইনে সিরিয়াল</h3>
            <p className="muted small">দিন বেছে নাম আর মোবাইল নম্বর দিলেই সিরিয়াল নম্বর আর আনুমানিক সময় পাবেন।</p>
            <BookingForm key={site.slug + today()} site={site} />
          </div>
        </aside>
      </div>

      <StickyBar onBook={() => open()} phone={site.chambers[0]?.serialPhone || site.phone} />
      <PoweredBy />

      {booking && (
        <Modal title={'সিরিয়াল: ' + site.name} onClose={() => setBooking(null)}>
          <BookingForm site={site} slotId={booking === 'any' ? undefined : booking} onClose={() => setBooking(null)} />
        </Modal>
      )}
    </div>
  )
}
