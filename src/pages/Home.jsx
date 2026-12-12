import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { PLATFORM_NAME, PLATFORM_TAGLINE, PLANS } from '../config.js'

const FEATURES = [
  { icon: '👨‍⚕️', title: 'নিজের প্রোফাইল সাইট', text: 'ছবি, ডিগ্রি, পদবি, কর্মস্থল আর কোন রোগের চিকিৎসা করেন, সব এক পাতায়।' },
  { icon: '🏥', title: 'চেম্বার ও সময়সূচি', text: 'একাধিক চেম্বার, কোন দিন কখন বসেন, ফি আর সিরিয়ালের ফোন নম্বর।' },
  { icon: '📅', title: 'অনলাইন সিরিয়াল', text: 'রোগী নিজেই তারিখ বেছে সিরিয়াল নেবেন, দিনের সীমা পূর্ণ হলে বন্ধ।' },
  { icon: '📋', title: 'সহজ ড্যাশবোর্ড', text: 'আজকের তালিকা, কে এসেছেন, কে আসেননি, আর ফোনে আসা সিরিয়াল যোগ।' },
  { icon: '🌐', title: 'ফ্রি সাবডোমেইন', text: 'শুরুতে ফ্রি ঠিকানা, পরে চাইলে নিজের ডোমেইন।' },
  { icon: '📱', title: 'মোবাইলে সুন্দর', text: 'বেশিরভাগ রোগী ফোন থেকে আসেন, তাই সাইট মোবাইলের জন্য বানানো।' },
]

const STEPS = [
  'মোবাইল নম্বর দিয়ে নিবন্ধন',
  'নাম, ডিগ্রি, পদবি আর কর্মস্থল লিখুন',
  'চেম্বার, দিন আর সময় যোগ করুন',
  'ডিজাইন বেছে সাইট চালু করুন',
]

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">বগুড়া থেকে শুরু</span>
            <h1>{PLATFORM_TAGLINE}</h1>
            <p className="lead">১০ মিনিটে নিজের ওয়েবসাইট বানান। রোগী অনলাইনে সিরিয়াল নেবেন, আপনি ড্যাশবোর্ডে দেখবেন কে এসেছেন।</p>
            <div className="row-gap">
              <Link to="/signup" className="btn btn-lg">ফ্রি শুরু করুন</Link>
              <Link to="/d/dr-sample-medicine" className="btn btn-lg ghost">নমুনা সাইট দেখুন</Link>
            </div>
          </div>
          <div className="hero-card">
            <div className="mock-head">
              <div className="avatar avatar-text" style={{ width: 56, height: 56, fontSize: 24 }}>ন</div>
              <div>
                <b>ডাঃ নমুনা রহমান</b>
                <div className="muted small">মেডিসিন বিশেষজ্ঞ</div>
              </div>
            </div>
            <div className="mock-row"><span>নমুনা ডায়াগনস্টিক সেন্টার</span><span className="muted small">শনি–বুধ, বিকাল ৫টা</span></div>
            <div className="mock-row"><span>নমুনা ক্লিনিক</span><span className="muted small">বৃহঃ, বিকাল ৩টা</span></div>
            <Link to="/d/dr-sample-medicine" className="btn block">সিরিয়াল নিন</Link>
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
            {STEPS.map((s, i) => (<li key={s}><span className="step-num">{['১', '২', '৩', '৪'][i]}</span>{s}</li>))}
          </ol>
          <div className="center"><Link to="/signup" className="btn btn-lg">এখনই শুরু করুন</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="center">দাম</h2>
          <p className="center muted">প্রস্তাবিত দাম, চূড়ান্ত নয়। ডোমেইন আলাদা।</p>
          <div className="cards-4">
            {PLANS.map((p) => (
              <div className="card plan" key={p.key}>
                <h3>{p.name}</h3>
                <div className="plan-price">{p.price}</div>
                <div className="muted small">{p.note}</div>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container center">
          <h2>নমুনা সাইটগুলো দেখুন</h2>
          <div className="row-gap center-row">
            <Link className="btn ghost" to="/d/dr-sample-medicine">মেডিসিন ডাক্তার</Link>
            <Link className="btn ghost" to="/d/dr-sample-child">শিশু বিশেষজ্ঞ</Link>
            <Link className="btn ghost" to="/c/sample-clinic">ছোট ক্লিনিক</Link>
          </div>
          <p className="muted small">{PLATFORM_NAME} এখন ডেমো পর্যায়ে।</p>
        </div>
      </section>
    </Layout>
  )
}
