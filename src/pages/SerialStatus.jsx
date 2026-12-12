import { useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { getSite, slotsOf, lookupBookings, estTime, nowServing } from '../store.js'
import { bn, fmtDate, fmtTime, today } from '../utils.js'
import { DemoBanner, PoweredBy } from '../components/Layout.jsx'
import { themeStyle } from '../components/ThemeVars.jsx'
import NotFound from './NotFound.jsx'

const STATUS_TEXT = { booked: 'নিশ্চিত', arrived: 'চেম্বারে এসেছেন', seen: 'দেখা শেষ', noshow: 'আসেননি', cancelled: 'বাতিল' }

export default function SerialStatus() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const site = getSite(slug)
  const [q, setQ] = useState(params.get('code') || '')
  if (!site) return <NotFound text="এই সাইট পাওয়া যায়নি।" />
  const query = params.get('code') || ''
  const found = query ? lookupBookings(site.slug, query) : []
  const back = (site.kind === 'doctor' ? '/d/' : '/c/') + site.slug

  return (
    <div className="tenant" style={themeStyle(site.theme)}>
      <DemoBanner />
      <header className="tenant-bar">
        <div className="container tenant-bar-row">
          <Link to={back} className="tenant-name">← {site.name}</Link>
        </div>
      </header>
      <main className="container narrow status-page">
        <h1>আমার সিরিয়াল</h1>
        <p className="muted">বুকিং কোড বা যে মোবাইল নম্বর দিয়ে সিরিয়াল নিয়েছেন সেটা লিখুন।</p>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); setParams(q ? { code: q.trim() } : {}) }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="যেমন: K7P2Q বা 01XXXXXXXXX" />
          <button className="btn" type="submit">খুঁজুন</button>
        </form>

        {query && found.length === 0 && (
          <div className="alert info">এই কোড বা নম্বরে আজ বা সামনের কোনো সিরিয়াল পাওয়া যায়নি। ডেমোতে সিরিয়াল শুধু যে ব্রাউজারে নেওয়া হয়েছে সেখানেই দেখা যায়।</div>
        )}

        {found.map((b) => {
          const slot = slotsOf(site).find((s) => s.id === b.slotId)
          if (!slot) return null
          const live = nowServing(site, slot, b.date)
          const ahead = live?.state === 'running' ? b.serial - live.number : null
          return (
            <div className="card status-card" key={b.id}>
              <div className="status-head">
                <div>
                  <div className="muted small">{fmtDate(b.date)}{b.date === today() ? ' (আজ)' : ''}</div>
                  <b>{slot.name}</b>
                  {slot.room && <div className="muted small">{slot.room}</div>}
                </div>
                <span className={'st st-' + b.status}>{STATUS_TEXT[b.status]}</span>
              </div>
              <div className="status-nums">
                <div><span className="muted small">আপনার নম্বর</span><b>{bn(b.serial)}</b></div>
                <div><span className="muted small">আনুমানিক সময়</span><b>{fmtTime(estTime(slot, b.serial))}</b></div>
                <div>
                  <span className="muted small">এখন চলছে</span>
                  <b>{live?.state === 'running' ? bn(live.number) : '–'}</b>
                </div>
              </div>
              {live?.state === 'running' && ahead > 0 && (
                <div className="alert info">আপনার আগে আর {bn(ahead)} জন। আনুমানিক {bn(ahead * (slot.avgMinutes || 10))} মিনিট।</div>
              )}
              {live?.state === 'running' && ahead !== null && ahead <= 0 && b.status === 'booked' && (
                <div className="alert info">আপনার নম্বর এসে গেছে বা পার হয়েছে। রিসেপশনে কোড বলুন।</div>
              )}
              {live?.state === 'notyet' && <div className="muted small">চেম্বার এখনো শুরু হয়নি।</div>}
              <div className="muted small">বুকিং কোড: <code className="code">{b.code}</code> · রোগী: {b.name}</div>
            </div>
          )
        })}

        <p className="muted small">নম্বর চলার তথ্য চেম্বারের ড্যাশবোর্ড থেকে আসে। ডেমোতে নমুনা চেম্বারের নম্বর সময় দেখে হিসাব করা।</p>
      </main>
      <PoweredBy />
    </div>
  )
}
