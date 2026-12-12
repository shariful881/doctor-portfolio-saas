import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Avatar from '../components/Avatar.jsx'
import Icon, { CAT_ICON } from '../components/Icon.jsx'
import { Stars } from '../components/Bits.jsx'
import { listSites, slotsOf } from '../store.js'
import { CATEGORIES } from '../sampleDoctors.js'
import { ChamberStatus } from './DoctorSite.jsx'
import { bn } from '../utils.js'

export function DoctorCard({ s }) {
  const slot = slotsOf(s)[0]
  return (
    <Link to={'/d/' + s.slug} className="find-card">
      <div className="find-top">
        <Avatar name={s.name} photo={s.photo} size={84} square />
        <div className="find-body">
          <b className="find-name">{s.name}</b>
          <div className="find-spec">{s.specialty}</div>
          <div className="find-deg">{s.degrees}</div>
          {s.rating && <Stars value={s.rating} count={s.ratingCount} small />}
        </div>
      </div>
      {slot && (
        <div className="find-foot">
          <div className="find-meta">
            <span><Icon name="pin" size={15} />{slot.name.replace(' (ডেমো)', '')}</span>
            {slot.fee ? <span><Icon name="wallet" size={15} />ফি ৳{bn(slot.fee)}</span> : null}
          </div>
          <div className="find-row">
            <ChamberStatus site={s} slot={slot} />
            <span className="find-cta">সিরিয়াল নিন<Icon name="arrow-right" size={15} /></span>
          </div>
        </div>
      )}
    </Link>
  )
}

export default function Explore() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || ''
  const [q, setQ] = useState('')
  const all = listSites()
  const sites = all.filter((s) => {
    if (cat && s.category !== cat) return false
    const hay = [s.name, s.specialty, s.workplace, s.address, ...(s.treats || []), ...(s.doctors || []).map((d) => d.specialty)].join(' ')
    return hay.includes(q.trim())
  })
  const doctors = sites.filter((s) => s.kind === 'doctor')
  const clinics = cat ? [] : sites.filter((s) => s.kind !== 'doctor')
  const count = (k) => all.filter((s) => s.category === k).length
  const catLabel = CATEGORIES.find((c) => c.key === cat)?.label

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ডাক্তার খুঁজুন</span>
          <h1>বগুড়ার বিশেষজ্ঞ ডাক্তার, অনলাইনে সিরিয়াল</h1>
          <p className="section-sub left">বিভাগ বেছে নিন বা রোগের নাম লিখুন, যেমন "ডায়াবেটিস" বা "দাঁত ব্যথা"।</p>
          <div className="search-box">
            <Icon name="search" size={20} />
            <input placeholder="নাম, রোগ বা বিশেষজ্ঞতা দিয়ে খুঁজুন" value={q} onChange={(e) => setQ(e.target.value)} />
            {q && <button className="search-clear" onClick={() => setQ('')} aria-label="মুছুন"><Icon name="x" size={16} /></button>}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cat-row">
            <button className={'cat' + (!cat ? ' on' : '')} onClick={() => setParams({})}>
              <span className="cat-ic"><Icon name="stethoscope" size={20} /></span>সব বিভাগ<small>{bn(all.filter((s) => s.kind === 'doctor').length)} জন</small>
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.key} className={'cat' + (cat === c.key ? ' on' : '')} onClick={() => setParams({ cat: c.key })}>
                <span className="cat-ic"><Icon name={CAT_ICON[c.key]} size={20} /></span>{c.label}<small>{bn(count(c.key))} জন</small>
              </button>
            ))}
          </div>

          <div className="result-head">
            <h2>{catLabel ? catLabel + ' বিশেষজ্ঞ' : 'সব ডাক্তার'}</h2>
            <span className="muted">{bn(doctors.length)} জন পাওয়া গেছে</span>
          </div>
          <div className="find-grid">
            {doctors.map((s) => <DoctorCard key={s.id} s={s} />)}
          </div>
          {sites.length === 0 && (
            <div className="empty-state">
              <span className="empty-ic"><Icon name="search" size={26} /></span>
              <b>কিছু পাওয়া যায়নি</b>
              <p className="muted">অন্য শব্দে খুঁজুন, বা সব বিভাগ দেখুন।</p>
            </div>
          )}

          {clinics.length > 0 && (
            <>
              <div className="result-head"><h2>ক্লিনিক ও ডায়াগনস্টিক</h2><span className="muted">{bn(clinics.length)}টি</span></div>
              <div className="find-grid">
                {clinics.map((s) => (
                  <Link key={s.id} to={'/c/' + s.slug} className="find-card">
                    <div className="find-top">
                      <span className="clinic-ic"><Icon name="hospital" size={36} stroke={1.6} /></span>
                      <div className="find-body">
                        <b className="find-name">{s.name}</b>
                        <div className="find-spec">ক্লিনিক ও ডায়াগনস্টিক</div>
                        <div className="find-deg">{s.tagline}</div>
                        {s.rating && <Stars value={s.rating} count={s.ratingCount} small />}
                      </div>
                    </div>
                    <div className="find-foot">
                      <div className="find-meta">
                        <span><Icon name="pin" size={15} />{s.address}</span>
                        <span><Icon name="users" size={15} />{bn((s.doctors || []).length)} জন ডাক্তার</span>
                      </div>
                      <div className="find-row"><span className="muted small">পরীক্ষার দামও দেখা যায়</span><span className="find-cta">সাইট দেখুন<Icon name="arrow-right" size={15} /></span></div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
          <p className="demo-note"><Icon name="info" size={16} />এই পাতার সব ডাক্তার ও ক্লিনিক ডেমো। নাম, ছবি (AI দিয়ে বানানো), প্রতিষ্ঠান আর নম্বর কাল্পনিক।</p>
        </div>
      </section>
    </Layout>
  )
}
