import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { PLATFORM_NAME, PLANS } from '../config.js'
import { Faqs } from '../components/Bits.jsx'
import { listSites } from '../store.js'
import { CATEGORIES } from '../sampleDoctors.js'

const BN = '০১২৩৪৫৬৭৮৯'
const DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি']
function mockDays() {
  const out = []
  for (let i = 0; i < 4; i++) {
    const d = new Date(); d.setDate(d.getDate() + i)
    out.push({ label: i === 0 ? 'আজ' : i === 1 ? 'কাল' : DAYS[d.getDay()], num: String(d.getDate()).replace(/\d/g, c => BN[c]) })
  }
  return out
}

const FEATURES = [
  { icon: '👨‍⚕️', title: 'নিজের প্রোফাইল সাইট', text: 'ডিগ্রি, পদবি, কর্মস্থল, BMDC নম্বর আর কোন রোগ দেখেন, রোগী যেভাবে খোঁজেন সেভাবে সাজানো।' },
  { icon: '📅', title: 'অনলাইন সিরিয়াল', text: 'রোগী দিন বেছে নাম আর মোবাইল দিলেই সিরিয়াল নম্বর আর আনুমানিক সময় পান। দিনের সীমা পূর্ণ হলে বন্ধ।' },
  { icon: '🔢', title: 'এখন কত নম্বর চলছে', text: 'রোগী বাড়ি থেকেই দেখেন কত নম্বর চলছে, তাই চেম্বারে ভিড় কমে।' },
  { icon: '📋', title: 'রিসেপশন ড্যাশবোর্ড', text: 'আজকের তালিকা, কে এসেছেন, কে আসেননি, ফোনে আসা সিরিয়াল যোগ, এক চাপে পরের রোগী।' },
  { icon: '🏥', title: 'একাধিক চেম্বার', text: 'প্রতিটা চেম্বারের আলাদা দিন, সময়, ফি, সিরিয়ালের ফোন আর ম্যাপ।' },
  { icon: '📱', title: 'মোবাইলে আগে', text: 'বেশিরভাগ রোগী ফোন থেকে আসেন। সিরিয়াল আর কলের বাটন সবসময় নিচে থাকে।' },
]

const STEPS = [
  ['মোবাইল নম্বর দিয়ে নিবন্ধন', 'কোনো কার্ড লাগবে না'],
  ['নাম, ডিগ্রি, পদবি, কর্মস্থল', 'যা ভিজিটিং কার্ডে থাকে'],
  ['চেম্বার, দিন আর সময়', 'দিনে কতজন দেখবেন সেটাও'],
  ['ডিজাইন বেছে সাইট চালু', 'ফ্রি ঠিকানা সাথে সাথে'],
]

const FAQ = [
  { q: 'ওয়েবসাইট বানাতে কি কম্পিউটার জানতে হবে?', a: 'না। ফর্ম পূরণ করার মতো সহজ। মোবাইল থেকেই করা যায়।' },
  { q: 'নিজের ডোমেইন (যেমন drname.com) লাগানো যাবে?', a: 'হ্যাঁ। শুরুতে ফ্রি ঠিকানা পাবেন, পরে অ্যাপের ভেতর থেকেই ডোমেইন কিনে লাগাতে পারবেন।' },
  { q: 'রোগীর তথ্য কি নিরাপদ?', a: 'প্রতিটা ডাক্তার ও ক্লিনিকের ডাটা আলাদা রাখা হবে, আর শুধু আপনি ও আপনার সহকারী দেখতে পাবেন।' },
  { q: 'আমার সহকারী কি সিরিয়াল দেখতে পারবেন?', a: 'হ্যাঁ। সহকারীর আলাদা লগইন থাকবে, তিনি ফোনের সিরিয়াল যোগ আর রোগী আসা-যাওয়া চিহ্নিত করবেন।' },
]

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">ডাক্তার ও ছোট ক্লিনিকের জন্য</span>
            <h1>রোগী অনলাইনে সিরিয়াল নেবেন, আপনি দেখবেন কে এসেছেন</h1>
            <p className="lead">১০ মিনিটে নিজের ওয়েবসাইট আর সিরিয়াল ব্যবস্থা। রোগী বাড়ি থেকেই দেখবেন কত নম্বর চলছে।</p>
            <div className="row-gap">
              <Link to="/signup" className="btn btn-lg">ফ্রি শুরু করুন</Link>
              <Link to="/d/dr-sample-medicine" className="btn btn-lg ghost">ডেমো সাইট দেখুন</Link>
            </div>
            <div className="hero-trust muted small">৩০ দিন ফ্রি · কোনো কার্ড লাগবে না · বাংলায়</div>
          </div>
          <div className="phone">
            <div className="phone-screen">
              <div className="ph-top">
                <img className="avatar" src={import.meta.env.BASE_URL + 'demo/medicine.jpg'} alt="" style={{ width: 52, height: 52 }} />
                <div>
                  <b>ডাঃ মাহমুদুল হাসান</b>
                  <div className="ph-small">এমবিবিএস, এফসিপিএস (মেডিসিন)</div>
                  <div className="ph-stars">★★★★★ <span>৪.৮</span></div>
                </div>
              </div>
              <div className="ph-chip"><i className="dot" />আজ বসছেন · ১২টা সিরিয়াল খালি</div>
              <div className="ph-label">কোন দিন আসবেন?</div>
              <div className="ph-dates">
                {mockDays().map((d, i) => <span key={i} className={i === 0 ? 'on' : ''}>{d.label}<b>{d.num}</b></span>)}
              </div>
              <div className="ph-preview">আনুমানিক সিরিয়াল <b>১৮</b>, সময় <b>সন্ধ্যা ৭:১৬</b></div>
              <div className="ph-btn">সিরিয়াল নিশ্চিত করুন</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">যা যা পাবেন</h2>
          <div className="cards-3">
            {FEATURES.map((f) => (
              <div className="card feature" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">চার ধাপে সাইট চালু</h2>
          <ol className="steps">
            {STEPS.map(([t, n], i) => (<li key={t}><span className="step-num">{['১', '২', '৩', '৪'][i]}</span><div><b>{t}</b><div className="muted small">{n}</div></div></li>))}
          </ol>
          <div className="center"><Link to="/signup" className="btn btn-lg">এখনই শুরু করুন</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">বিভাগ অনুযায়ী ডেমো সাইট দেখুন</h2>
          <p className="center muted">প্রতিটা বিভাগের ডাক্তারের জন্য আলাদা রঙ আর লেখা। নাম আর ছবি কাল্পনিক।</p>
          <div className="demo-strip">
            {listSites().filter((x) => x.demo).map((d) => {
              const c = CATEGORIES.find((k) => k.key === d.category)
              return (
                <Link key={d.slug} to={'/d/' + d.slug} className="demo-tile">
                  <img src={d.photo} alt={d.name} loading="lazy" />
                  <b>{c ? c.label : d.specialty}</b>
                  <span>{d.name}</span>
                </Link>
              )
            })}
            <Link to="/c/sample-clinic" className="demo-tile clinic"><div className="demo-clinic-icon">🏥</div><b>ছোট ক্লিনিক</b><span>৪ ডাক্তার, পরীক্ষার দাম</span></Link>
          </div>
          <p className="center muted small">সিরিয়াল নিয়ে দেখুন, তারপর <Link to="/dashboard/dr-sample-medicine">ড্যাশবোর্ডে</Link> সেটা দেখা যাবে।</p>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="center">দাম</h2>
          <p className="center muted">প্রস্তাবিত দাম, চূড়ান্ত নয়। নিজের ডোমেইনের খরচ আলাদা।</p>
          <div className="cards-4">
            {PLANS.map((p, i) => (
              <div className={'card plan' + (i === 1 ? ' featured' : '')} key={p.key}>
                {i === 1 && <span className="plan-badge">সবচেয়ে জনপ্রিয়</span>}
                <h3>{p.name}</h3>
                <div className="plan-price">{p.price}</div>
                <div className="muted small">{p.note}</div>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <Link to="/signup" className={'btn block' + (i === 1 ? '' : ' ghost')}>শুরু করুন</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="center">প্রশ্নোত্তর</h2>
          <Faqs items={FAQ} />
          <div className="cta-band card">
            <div>
              <b>আজই আপনার চেম্বারের সাইট চালু করুন</b>
              <div className="muted small">{PLATFORM_NAME} এখন ডেমো পর্যায়ে, নিবন্ধনের ডাটা শুধু আপনার ব্রাউজারে থাকে।</div>
            </div>
            <Link to="/signup" className="btn btn-lg">ফ্রি শুরু করুন</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
