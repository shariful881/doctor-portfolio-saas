import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Avatar from '../components/Avatar.jsx'
import { listSites } from '../store.js'

export default function Explore() {
  const [q, setQ] = useState('')
  const sites = listSites().filter((s) => {
    const hay = [s.name, s.specialty, s.workplace, s.address, ...(s.doctors || []).map((d) => d.specialty)].join(' ')
    return hay.includes(q.trim())
  })
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1>ডাক্তার ও ক্লিনিক</h1>
          <input className="search" placeholder="নাম, বিশেষজ্ঞতা বা এলাকা দিয়ে খুঁজুন" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="cards-3">
            {sites.map((s) => (
              <Link key={s.id} to={(s.kind === 'doctor' ? '/d/' : '/c/') + s.slug} className="card site-card">
                <Avatar name={s.name} photo={s.photo} size={56} />
                <div>
                  <b>{s.name}</b>
                  <div className="muted small">{s.kind === 'doctor' ? s.specialty : 'ক্লিনিক · ' + (s.address || '')}</div>
                  {s.sample && <span className="tag">নমুনা</span>}
                </div>
              </Link>
            ))}
          </div>
          {sites.length === 0 && <p className="muted">কিছু পাওয়া যায়নি।</p>}
        </div>
      </section>
    </Layout>
  )
}
