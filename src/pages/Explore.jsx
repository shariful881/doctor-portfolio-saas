import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Avatar from '../components/Avatar.jsx'
import { Stars } from '../components/Bits.jsx'
import { listSites, slotsOf } from '../store.js'
import { CATEGORIES } from '../sampleDoctors.js'
import { ChamberStatus } from './DoctorSite.jsx'
import { bn } from '../utils.js'

export function DoctorCard({ s }) {
  const slot = slotsOf(s)[0]
  return (
    <Link to={'/d/' + s.slug} className="card find-card">
      <Avatar name={s.name} photo={s.photo} size={76} />
      <div className="find-body">
        <b className="find-name">{s.name}</b>
        <div className="find-spec">{s.specialty}</div>
        <div className="muted small">{s.degrees}</div>
        {s.rating && <div className="small"><Stars value={s.rating} count={s.ratingCount} small /></div>}
        {slot && <div className="find-status"><ChamberStatus site={s} slot={slot} /></div>}
      </div>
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

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1>ডাক্তার খুঁজুন</h1>
          <p className="muted">বিভাগ বেছে নিন বা রোগের নাম লিখুন, যেমন "ডায়াবেটিস" বা "দাঁত ব্যথা"।</p>
          <input className="search" placeholder="নাম, রোগ বা বিশেষজ্ঞতা দিয়ে খুঁজুন" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="cat-grid">
            <button className={'cat' + (!cat ? ' on' : '')} onClick={() => setParams({})}><span>🏥</span>সব বিভাগ</button>
            {CATEGORIES.map((c) => (
              <button key={c.key} className={'cat' + (cat === c.key ? ' on' : '')} onClick={() => setParams({ cat: c.key })}>
                <span>{c.icon}</span>{c.label}<small>{bn(count(c.key))} জন</small>
              </button>
            ))}
          </div>
          <div className="find-grid">
            {doctors.map((s) => <DoctorCard key={s.id} s={s} />)}
          </div>
          {clinics.length > 0 && (
            <>
              <h2>ক্লিনিক</h2>
              <div className="find-grid">
                {clinics.map((s) => (
                  <Link key={s.id} to={'/c/' + s.slug} className="card find-card">
                    <Avatar name={s.name} photo={s.photo} size={76} />
                    <div className="find-body">
                      <b className="find-name">{s.name}</b>
                      <div className="find-spec">ক্লিনিক · {s.address}</div>
                      <div className="muted small">{bn((s.doctors || []).length)} জন ডাক্তার · পরীক্ষার দাম</div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
          {sites.length === 0 && <p className="muted">কিছু পাওয়া যায়নি।</p>}
          <p className="demo-note">এই পাতার সব ডাক্তার ডেমো। নাম, ছবি (AI দিয়ে বানানো), প্রতিষ্ঠান আর নম্বর কাল্পনিক।</p>
        </div>
      </section>
    </Layout>
  )
}
