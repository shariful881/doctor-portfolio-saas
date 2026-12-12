import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getSite, countActive, availability, nowServing } from '../store.js'
import { bn, fmtDays, fmtRange, fmtDate, today } from '../utils.js'
import Avatar from '../components/Avatar.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import { DemoBanner, TenantFooter } from '../components/Layout.jsx'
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
        <i className="dot" />আজ বসছেন{live?.state === 'running' ? ` · এখন ${bn(live.number)} নম্বর` : ''}{left !== null ? ` · ${bn(Math.max(left, 0))}টা খালি` : ''}
      </span>
    )
  }
  return <span className="status-chip"><Icon name="calendar" size={14} />পরের দিন: {av.daysAhead === 1 ? 'আগামীকাল' : fmtDate(av.date)}</span>
}

function Block({ id, icon, title, children, first }) {
  return (
    <section className={'block' + (first ? ' first' : '')} id={id}>
      <h2 className="block-title"><span className="bt-icon"><Icon name={icon} size={18} /></span>{title}</h2>
      {children}
    </section>
  )
}

export default function DoctorSite() {
  const { slug } = useParams()
  const site = getSite(slug)
  const [booking, setBooking] = useState(null)
  if (!site || site.kind !== 'doctor') return <NotFound text="এই ডাক্তারের সাইট পাওয়া যায়নি।" />
  const dark = darkHero(site.theme)
  const open = (id) => setBooking(id || 'any')
  const minFee = Math.min(...site.chambers.map((c) => c.fee || Infinity))

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <Jump to="top" className="tenant-id">
            <Avatar name={site.name} photo={site.photo} size={36} />
            <span><b>{site.name}</b><small>{site.specialty}</small></span>
          </Jump>
          <nav className="tenant-nav hide-sm">
            <Jump to="chambers">চেম্বার</Jump>
            <Jump to="about">পরিচিতি</Jump>
            {site.reviews?.length ? <Jump to="reviews">রোগীর মত</Jump> : null}
            <Link to={'/s/' + site.slug}>আমার সিরিয়াল</Link>
          </nav>
          <button className="btn btn-sm hide-sm" onClick={() => open()}><Icon name="calendar-check" size={16} />সিরিয়াল নিন</button>
        </div>
      </header>

      <section id="top" className={'doc-hero' + (dark ? ' dark' : '')}>
        <div className="hero-pattern" aria-hidden />
        <div className="container doc-hero-grid">
          <div className="doc-photo">
            <Avatar name={site.name} photo={site.photo} size={220} square />
            {site.sample && <span className="photo-tag">{site.demo ? 'ডেমো প্রোফাইল' : 'নমুনা'}</span>}
          </div>
          <div className="doc-hero-text">
            <div className="specialty-kicker">{site.specialty}</div>
            <h1>{site.name}</h1>
            <div className="degrees">{site.degrees}</div>
            {site.designation && site.designation !== site.specialty && <div className="designation"><Icon name="award" size={16} />{site.designation}</div>}
            {site.workplace && <div className="workplace"><Icon name="hospital" size={16} />{site.workplace}</div>}
            {site.rating ? <div className="hero-rating"><Stars value={site.rating} count={site.ratingCount} /></div> : null}
            <div className="trust-row">
              {site.bmdc && <span className="trust"><Icon name="badge" size={15} />BMDC রেজি. {site.bmdc}{site.verified ? ' · যাচাই করা' : ''}</span>}
              {site.languages && <span className="trust"><Icon name="globe" size={15} />{site.languages}</span>}
            </div>
            <div className="hero-ctas hide-sm">
              <button className="btn btn-lg" onClick={() => open()}><Icon name="calendar-check" size={18} />অনলাইনে সিরিয়াল নিন</button>
              {site.phone && <a className="btn btn-lg ghost" href={tel(site.phone)}><Icon name="phone" size={18} />কল করুন</a>}
              {site.whatsapp && <a className="btn btn-lg ghost" href={wa(site.whatsapp)} target="_blank" rel="noreferrer"><Icon name="chat" size={18} />WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="info-strip">
          {site.experienceYears ? <div><span className="is-ic"><Icon name="award" size={20} /></span><b>{bn(site.experienceYears)}+ বছর</b><small>অভিজ্ঞতা</small></div> : null}
          {site.patientsSeen ? <div><span className="is-ic"><Icon name="users" size={20} /></span><b>{bn(site.patientsSeen.toLocaleString('en-US'))}+</b><small>রোগী দেখেছেন</small></div> : null}
          <div><span className="is-ic"><Icon name="hospital" size={20} /></span><b>{bn(site.chambers.length)}টি চেম্বার</b><small>{site.chambers.map((c) => c.address?.split(',')[0]).join(', ')}</small></div>
          {Number.isFinite(minFee) && <div><span className="is-ic"><Icon name="wallet" size={20} /></span><b>৳{bn(minFee)}</b><small>পরামর্শ ফি থেকে শুরু</small></div>}
        </div>
      </div>

      <div className="container doc-layout">
        <main className="doc-main">
          {site.treats?.length > 0 && (
            <Block icon="stethoscope" title="যেসব সমস্যায় দেখান" first>
              {site.forWhom && <p className="muted for-whom"><Icon name="user" size={15} />রোগী: {site.forWhom}</p>}
              <div className="chips">{site.treats.map((t) => <span className="chip" key={t}><Icon name="check" size={14} stroke={2.4} />{t}</span>)}</div>
            </Block>
          )}

          <Block id="chambers" icon="pin" title="চেম্বার ও সময়সূচি">
            <div className="chambers">
              {site.chambers.map((c) => (
                <article className="chamber" key={c.id}>
                  <div className="chamber-head">
                    <h3>{c.name}</h3>
                    <ChamberStatus site={site} slot={c} />
                  </div>
                  <ul className="chamber-info">
                    <li><Icon name="pin" size={17} /><span>{c.address}{c.room ? ` · ${c.room}` : ''}</span></li>
                    <li><Icon name="calendar" size={17} /><span>{fmtDays(c.days)}</span></li>
                    <li><Icon name="clock" size={17} /><span>{fmtRange(c.start, c.end)}</span></li>
                    {c.fee ? <li><Icon name="wallet" size={17} /><span>নতুন ৳{bn(c.fee)}{c.oldFee ? ` · রিপোর্ট দেখাতে ৳${bn(c.oldFee)}` : ''}</span></li> : null}
                    {c.serialPhone && <li><Icon name="phone" size={17} /><a href={tel(c.serialPhone)}>{bn(c.serialPhone)}</a></li>}
                  </ul>
                  <div className="chamber-actions">
                    <button className="btn" onClick={() => open(c.id)}>এই চেম্বারে সিরিয়াল</button>
                    <a className="btn ghost" target="_blank" rel="noreferrer" href={mapUrl(c.name + ', ' + c.address)}><Icon name="pin" size={16} />ম্যাপ</a>
                  </div>
                </article>
              ))}
            </div>
          </Block>

          <Block id="about" icon="user" title="পরিচিতি">
            {site.about && <p className="about-text">{site.about}</p>}
            {site.education?.length > 0 && (
              <>
                <h3 className="sub-title">শিক্ষা ও প্রশিক্ষণ</h3>
                <ul className="timeline">
                  {site.education.map((e) => (<li key={e.title}><span className="tl-ic"><Icon name="cap" size={16} /></span><div><b>{e.title}</b><span>{e.place}</span></div></li>))}
                </ul>
              </>
            )}
          </Block>

          {site.reviews?.length > 0 && (
            <Block id="reviews" icon="chat" title="রোগীর মত">
              {site.rating ? <div className="review-summary"><b>{bn(site.rating.toFixed(1))}</b><div><Stars value={site.rating} /><small>{bn(site.ratingCount)} জন রোগীর মত থেকে</small></div></div> : null}
              <Reviews items={site.reviews} />
            </Block>
          )}

          {site.faqs?.length > 0 && (
            <Block icon="info" title="প্রায়ই জিজ্ঞেস করা প্রশ্ন">
              <Faqs items={site.faqs} />
            </Block>
          )}

          {site.demo && <p className="demo-note"><Icon name="info" size={16} />এটা একটা ডেমো সাইট। ডাক্তারের নাম, ছবি (AI দিয়ে বানানো), প্রতিষ্ঠান, রিভিউ আর ফোন নম্বর সবই কাল্পনিক, শুধু দেখানোর জন্য।</p>}
        </main>

        <aside className="book-aside">
          <div className="book-card">
            <div className="book-head">
              <div><b>অনলাইনে সিরিয়াল</b><small>নাম আর মোবাইল দিলেই নম্বর ও সময়</small></div>
              <span className="free-tag">ফ্রি</span>
            </div>
            <div className="book-body">
              <BookingForm key={site.slug + today()} site={site} />
            </div>
          </div>
          <Link to={'/s/' + site.slug} className="aside-link"><Icon name="hash" size={16} />আগে সিরিয়াল নিয়েছেন? অবস্থা দেখুন<Icon name="chevron-right" size={16} /></Link>
        </aside>
      </div>

      <StickyBar onBook={() => open()} phone={site.chambers[0]?.serialPhone || site.phone} />
      <TenantFooter site={site} places={site.chambers.map((c) => `${c.name}, ${c.address}`)} />

      {booking && (
        <Modal title={'সিরিয়াল: ' + site.name} onClose={() => setBooking(null)}>
          <BookingForm site={site} slotId={booking === 'any' ? undefined : booking} onClose={() => setBooking(null)} />
        </Modal>
      )}
    </div>
  )
}
