import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { PLANS } from '../config.js'
import { Faqs, SectionHead } from '../components/Bits.jsx'
import Icon, { CAT_ICON } from '../components/Icon.jsx'
import { listSites } from '../store.js'
import { CATEGORIES } from '../sampleDoctors.js'
import { THEMES } from '../config.js'

const BN = '০১২৩৪৫৬৭৮৯'
const DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি']
const toBn = (n) => String(n).replace(/\d/g, (c) => BN[c])
function mockDays() {
  const out = []
  for (let i = 0; i < 4; i++) {
    const d = new Date(); d.setDate(d.getDate() + i)
    out.push({ label: i === 0 ? 'আজ' : i === 1 ? 'কাল' : DAYS[d.getDay()], num: toBn(d.getDate()) })
  }
  return out
}
const photo = (f) => import.meta.env.BASE_URL + 'demo/' + f

const FEATURES = [
  { icon: 'user', title: 'নিজের প্রোফাইল সাইট', text: 'ডিগ্রি, পদবি, কর্মস্থল, BMDC নম্বর আর কোন রোগ দেখেন, রোগী যেভাবে খোঁজেন সেভাবে সাজানো।' },
  { icon: 'calendar-check', title: 'অনলাইন সিরিয়াল', text: 'রোগী দিন বেছে নাম আর মোবাইল দিলেই সিরিয়াল নম্বর আর আনুমানিক সময় পান। দিনের সীমা পূর্ণ হলে বন্ধ।' },
  { icon: 'hash', title: 'এখন কত নম্বর চলছে', text: 'রোগী বাড়ি থেকেই দেখেন কত নম্বর চলছে, তাই চেম্বারে ভিড় কমে।' },
  { icon: 'dashboard', title: 'রিসেপশন ড্যাশবোর্ড', text: 'আজকের তালিকা, কে এসেছেন, কে আসেননি, ফোনে আসা সিরিয়াল যোগ, এক চাপে পরের রোগী।' },
  { icon: 'hospital', title: 'একাধিক চেম্বার', text: 'প্রতিটা চেম্বারের আলাদা দিন, সময়, ফি, সিরিয়ালের ফোন আর ম্যাপ।' },
  { icon: 'phoneapp', title: 'মোবাইলে আগে', text: 'বেশিরভাগ রোগী ফোন থেকে আসেন। সিরিয়াল আর কলের বাটন সবসময় হাতের কাছে।' },
]

const STEPS = [
  ['মোবাইল নম্বর দিয়ে নিবন্ধন', 'কোনো কার্ড লাগবে না', 'phoneapp'],
  ['নাম, ডিগ্রি, পদবি, কর্মস্থল', 'যা ভিজিটিং কার্ডে থাকে', 'user'],
  ['চেম্বার, দিন আর সময়', 'দিনে কতজন দেখবেন সেটাও', 'clock'],
  ['ডিজাইন বেছে সাইট চালু', 'ফ্রি ঠিকানা সাথে সাথে', 'zap'],
]

const FAQ = [
  { q: 'ওয়েবসাইট বানাতে কি কম্পিউটার জানতে হবে?', a: 'না। ফর্ম পূরণ করার মতো সহজ। মোবাইল থেকেই করা যায়।' },
  { q: 'নিজের ডোমেইন (যেমন drname.com) লাগানো যাবে?', a: 'হ্যাঁ। শুরুতে ফ্রি ঠিকানা পাবেন, পরে অ্যাপের ভেতর থেকেই ডোমেইন কিনে লাগাতে পারবেন।' },
  { q: 'রোগীর তথ্য কি নিরাপদ?', a: 'প্রতিটা ডাক্তার ও ক্লিনিকের ডাটা আলাদা রাখা হবে, আর শুধু আপনি ও আপনার সহকারী দেখতে পাবেন।' },
  { q: 'আমার সহকারী কি সিরিয়াল দেখতে পারবেন?', a: 'হ্যাঁ। সহকারীর আলাদা লগইন থাকবে, তিনি ফোনের সিরিয়াল যোগ আর রোগী আসা-যাওয়া চিহ্নিত করবেন।' },
  { q: 'রোগীর কাছ থেকে কি টাকা নেওয়া হবে?', a: 'না। রোগী অনলাইনে ফ্রি সিরিয়াল নেবেন, ফি আগের মতোই চেম্বারে দেবেন।' },
]

const QUEUE = [
  ['১৪', 'রহিমা বেগম', 'দেখা শেষ', 'seen'],
  ['১৫', 'আব্দুল করিম', 'এখন দেখছেন', 'now'],
  ['১৬', 'সাবিনা ইয়াসমিন', 'এসেছেন', 'arrived'],
  ['১৭', 'মোঃ জাহিদ', 'অনলাইনে বুকড', 'booked'],
]

export default function Home() {
  const demos = listSites().filter((x) => x.demo && x.kind === 'doctor')
  return (
    <Layout>
      {/* হিরো */}
      <section className="home-hero">
        <div className="hero-bg" aria-hidden />
        <div className="container home-hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow pill-eyebrow"><Icon name="stethoscope" size={15} />ডাক্তার, চেম্বার ও ছোট ক্লিনিকের জন্য</span>
            <h1>রোগী এখন <span className="accent">গুগলে ডাক্তার খোঁজেন</span>, সিরিয়ালও নেন অনলাইনে</h1>
            <p className="lead">তাই ডাক্তার হিসেবে নিজের একটা পেশাদার পোর্টফোলিও ওয়েবসাইট এখন জরুরি। চেম্বার সাইটে কয়েক মিনিটেই পাবেন নিজের সাইট আর অনলাইন সিরিয়াল ব্যবস্থা।</p>
            <div className="hero-ctas">
              <Link to="/signup" className="btn btn-lg">ফ্রি শুরু করুন<Icon name="arrow-right" size={18} /></Link>
              <Link to="/d/dr-sample-medicine" className="btn btn-lg ghost"><Icon name="play" size={18} />ডেমো সাইট দেখুন</Link>
            </div>
            <ul className="hero-checks">
              <li><Icon name="check" size={16} />৩০ দিন ফ্রি</li>
              <li><Icon name="check" size={16} />কোনো কার্ড লাগবে না</li>
              <li><Icon name="check" size={16} />পুরোটা বাংলায়</li>
            </ul>
            <div className="hero-proof">
              <div className="av-stack">
                {demos.slice(0, 5).map((d) => <img key={d.slug} src={d.photo} alt="" />)}
              </div>
              <span><b>৯টি বিভাগের</b> ডেমো সাইট তৈরি, নিজে খুলে দেখুন</span>
            </div>
          </div>

          <div className="hero-visual reveal d2">
            <div className="phone">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="ph-top">
                  <img src={photo('medicine.jpg')} alt="" />
                  <div>
                    <b>ডাঃ মাহমুদুল হাসান</b>
                    <div className="ph-small">মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ</div>
                    <div className="ph-stars">★★★★★ <span>৪.৮</span></div>
                  </div>
                </div>
                <div className="ph-chip"><i className="dot" />আজ বসছেন · ১২টা সিরিয়াল খালি</div>
                <div className="ph-label">কোন দিন আসবেন?</div>
                <div className="ph-dates">
                  {mockDays().map((d, i) => <span key={i} className={i === 0 ? 'on' : ''}>{d.label}<b>{d.num}</b></span>)}
                </div>
                <div className="ph-preview">আনুমানিক সিরিয়াল <b>১৮</b> · সময় <b>সন্ধ্যা ৭:১৬</b></div>
                <div className="ph-btn">সিরিয়াল নিশ্চিত করুন</div>
              </div>
            </div>
            <div className="float-card fc-1 fc-search">
              <span className="fc-icon live"><Icon name="search" size={16} /></span>
              <div><small>গুগলে খোঁজা হলো</small><b>বগুড়া মেডিসিন ডাক্তার</b></div>
            </div>
            <div className="float-card fc-2">
              <span className="fc-icon ok"><Icon name="check" size={16} stroke={2.6} /></span>
              <div><b>নতুন সিরিয়াল #১৮</b><small>অনলাইনে, এইমাত্র</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* সংখ্যা */}
      <section className="stats-band">
        <div className="container stats-grid">
          <div><b>১০ মিনিট</b><span>সাইট চালু হতে</span></div>
          <div><b>২৪ ঘণ্টা</b><span>অনলাইন সিরিয়াল খোলা</span></div>
          <div><b>৳০</b><span>রোগীর সিরিয়াল খরচ</span></div>
          <div><b>৯টি</b><span>বিভাগের তৈরি ডিজাইন</span></div>
        </div>
      </section>

      {/* কেন এখনই */}
      <section className="section why">
        <div className="container">
          <SectionHead eyebrow="কেন এখনই" title="রোগীর অভ্যাস বদলে গেছে" sub="আগে রোগী আত্মীয়-প্রতিবেশীর কাছে ডাক্তারের খোঁজ নিতেন। এখন হাতের ফোনে গুগলে লিখে খোঁজেন, আর লাইনে না দাঁড়িয়ে অনলাইনে সিরিয়াল নিতে চান।" />
          <div className="why-grid">
            <article className="why-card">
              <div className="why-num">১</div>
              <h3>রোগী গুগলে ডাক্তার খোঁজেন</h3>
              <p>রোগের নাম আর এলাকা লিখে খোঁজেন। আপনার নিজের সাইট থাকলে আপনার নাম, ছবি, ডিগ্রি আর চেম্বারের সময় সেখানেই দেখা যায়।</p>
              <div className="g-mock" aria-label="সার্চ ফলাফলের নমুনা">
                <div className="g-bar"><Icon name="search" size={16} /><span>বগুড়া হৃদরোগ বিশেষজ্ঞ ডাক্তার</span></div>
                <div className="g-result">
                  <div className="g-site">
                    <img src={photo('cardio.jpg')} alt="" />
                    <span><b>চেম্বার সাইট</b><small>chambersite.com › dr-aziz</small></span>
                  </div>
                  <div className="g-title">ডাঃ মোঃ আজিজুর রহমান | হৃদরোগ বিশেষজ্ঞ, বগুড়া</div>
                  <div className="g-rating"><span className="g-stars">★★★★★</span> ৪.৯ · রোগীর মত</div>
                  <p className="g-snip">এমবিবিএস, এমডি (কার্ডিওলজি)। চেম্বার: কলোনি, বগুড়া। রবি থেকে বুধ, বিকাল ৩টা থেকে রাত ৮টা। অনলাইনে সিরিয়াল নিন।</p>
                  <div className="g-links"><span>অনলাইনে সিরিয়াল</span><span>চেম্বার ও সময়</span><span>পরিচিতি</span></div>
                </div>
                <div className="g-result faded">
                  <div className="g-title">বগুড়ার ডাক্তারদের তালিকা ও ফোন নম্বর</div>
                  <p className="g-snip">অনেক ডাক্তারের নাম একসাথে, তথ্য কতটা হালনাগাদ বলা কঠিন…</p>
                </div>
              </div>
              <small className="why-note">নমুনা ছবি, কাল্পনিক ডাক্তার।</small>
            </article>

            <article className="why-card">
              <div className="why-num">২</div>
              <h3>রোগী অনলাইনে সিরিয়াল নেন</h3>
              <p>ফোনে বারবার কল না করে, সাইট থেকেই দিন বেছে নাম আর মোবাইল দিয়ে সিরিয়াল নম্বর পেয়ে যান। আপনার সহকারীর চাপও কমে।</p>
              <ol className="flow">
                <li><span className="flow-ic"><Icon name="search" size={20} /></span><div><b>সাইট খুঁজে পান</b><small>গুগল বা ফেসবুক থেকে</small></div></li>
                <li><span className="flow-ic"><Icon name="calendar" size={20} /></span><div><b>দিন বেছে নাম দেন</b><small>নাম আর মোবাইল নম্বর</small></div></li>
                <li><span className="flow-ic"><Icon name="hash" size={20} /></span><div><b>সিরিয়াল নম্বর পান</b><small>আনুমানিক সময়সহ</small></div></li>
                <li><span className="flow-ic done"><Icon name="check" size={20} stroke={2.6} /></span><div><b>সময়মতো চেম্বারে আসেন</b><small>বাড়ি থেকেই দেখেন কত নম্বর চলছে</small></div></li>
              </ol>
            </article>
          </div>

          <div className="must-have">
            <div className="mh-copy">
              <span className="mh-ic"><Icon name="award" size={26} /></span>
              <div>
                <h3>ডাক্তার হিসেবে নিজের পেশাদার পোর্টফোলিও ওয়েবসাইট এখন জরুরি</h3>
                <p>এটা আপনার অনলাইন পরিচয়, যেখানে রোগী আপনাকে দেখে ভরসা করেন।</p>
              </div>
            </div>
            <ul className="mh-list">
              <li><Icon name="badge" size={18} /><span><b>ভরসা তৈরি হয়</b>ডিগ্রি, BMDC নম্বর, অভিজ্ঞতা এক জায়গায়</span></li>
              <li><Icon name="clock" size={18} /><span><b>সঠিক তথ্য</b>চেম্বারের সময় বদলালে নিজেই ঠিক করে নেন</span></li>
              <li><Icon name="globe" size={18} /><span><b>নিজের নামে ঠিকানা</b>শুধু ফেসবুক পেজ বা তালিকার উপর নির্ভর নয়</span></li>
              <li><Icon name="calendar-check" size={18} /><span><b>সিরিয়াল সারাদিন খোলা</b>রাতেও রোগী সিরিয়াল নিতে পারেন</span></li>
            </ul>
            <Link to="/signup" className="btn btn-lg light">নিজের সাইট বানান<Icon name="arrow-right" size={18} /></Link>
          </div>
        </div>
      </section>

      {/* ফিচার */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="ফিচার" title="চেম্বার চালাতে যা যা লাগে, এক জায়গায়" sub="রোগী খোঁজা থেকে চেম্বারে ডাক পাওয়া পর্যন্ত পুরো পথটা সহজ করে দেয়।" />
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="feature" key={f.title}>
                <span className="feature-icon"><Icon name={f.icon} size={22} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ড্যাশবোর্ড দেখানো */}
      <section className="section alt">
        <div className="container showcase">
          <div className="showcase-copy">
            <span className="eyebrow">রিসেপশন</span>
            <h2>সহকারীর হাতে পুরো দিনের তালিকা</h2>
            <p className="section-sub left">অনলাইন আর ফোনের সব সিরিয়াল এক তালিকায়। রোগী এলে এক চাপে চিহ্নিত, দেখা শেষ হলে এক চাপে পরের জন।</p>
            <ul className="check-list">
              <li><Icon name="check" size={18} />ফোনে আসা সিরিয়াল আধা মিনিটে যোগ</li>
              <li><Icon name="check" size={18} />কে এসেছেন, কে আসেননি এক নজরে</li>
              <li><Icon name="check" size={18} />রোগীর ফোনে এখনকার নম্বর নিজে থেকেই বদলায়</li>
            </ul>
            <Link to="/dashboard/dr-sample-medicine" className="btn ghost">ড্যাশবোর্ড ডেমো খুলুন<Icon name="arrow-right" size={18} /></Link>
          </div>
          <div className="mock-dash">
            <div className="md-top"><span className="md-dots"><i /><i /><i /></span><span>আজকের সিরিয়াল · সিটি ডায়াগনস্টিক</span></div>
            <div className="md-stats">
              <div><b>২৪</b><span>মোট</span></div>
              <div><b>১৪</b><span>দেখা শেষ</span></div>
              <div><b>৩</b><span>অপেক্ষায়</span></div>
            </div>
            <div className="md-now"><span>এখন ডাকুন</span><b>১৫ নম্বর · আব্দুল করিম</b></div>
            <div className="md-list">
              {QUEUE.map(([n, name, st, cls]) => (
                <div className={'md-row ' + cls} key={n}><span className="md-num">{n}</span><span className="md-name">{name}</span><span className={'md-st ' + cls}>{st}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ধাপ */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="কীভাবে শুরু করবেন" title="চার ধাপে সাইট চালু" sub="ভিজিটিং কার্ডে যা লেখা থাকে, সেটুকু থাকলেই যথেষ্ট।" />
          <ol className="steps">
            {STEPS.map(([t, n, ic], i) => (
              <li key={t}>
                <span className="step-icon"><Icon name={ic} size={22} /><i>{toBn(i + 1)}</i></span>
                <b>{t}</b>
                <span>{n}</span>
              </li>
            ))}
          </ol>
          <div className="center"><Link to="/signup" className="btn btn-lg">এখনই শুরু করুন<Icon name="arrow-right" size={18} /></Link></div>
        </div>
      </section>

      {/* ডেমো সাইট */}
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="ডেমো" title="বিভাগ অনুযায়ী তৈরি সাইট দেখুন" sub="প্রতিটা বিভাগের জন্য আলাদা রঙ আর লেখা। ডাক্তারের নাম আর ছবি কাল্পনিক, AI দিয়ে বানানো।" />
          <div className="demo-grid">
            {demos.map((d) => {
              const c = CATEGORIES.find((k) => k.key === d.category)
              const t = THEMES[d.theme] || THEMES.clean
              return (
                <Link key={d.slug} to={'/d/' + d.slug} className="demo-card" style={{ '--c': t.primary, '--cs': t.soft }}>
                  <div className="demo-photo"><img src={d.photo} alt={d.name} loading="lazy" /></div>
                  <div className="demo-body">
                    <span className="demo-cat"><Icon name={CAT_ICON[d.category]} size={14} />{c ? c.label : d.specialty}</span>
                    <b>{d.name}</b>
                    <span className="demo-go">সাইট দেখুন<Icon name="arrow-right" size={15} /></span>
                  </div>
                </Link>
              )
            })}
            <Link to="/c/sample-clinic" className="demo-card clinic" style={{ '--c': '#1e3a8a', '--cs': '#dbeafe' }}>
              <div className="demo-photo clinic-photo"><Icon name="hospital" size={56} stroke={1.5} /></div>
              <div className="demo-body">
                <span className="demo-cat"><Icon name="users" size={14} />ছোট ক্লিনিক</span>
                <b>৪ ডাক্তার, পরীক্ষার দাম</b>
                <span className="demo-go">সাইট দেখুন<Icon name="arrow-right" size={15} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* দাম */}
      <section className="section" id="pricing">
        <div className="container">
          <SectionHead eyebrow="দাম" title="ছোট চেম্বারের বাজেটে" sub="প্রস্তাবিত দাম, চূড়ান্ত নয়। নিজের ডোমেইনের খরচ আলাদা।" />
          <div className="pricing">
            {PLANS.map((p, i) => {
              const [amount, per] = p.price.split('/')
              return (
                <div className={'plan' + (i === 1 ? ' featured' : '')} key={p.key}>
                  {i === 1 && <span className="plan-badge">সবচেয়ে জনপ্রিয়</span>}
                  <h3>{p.name}</h3>
                  <div className="plan-note">{p.note}</div>
                  <div className="plan-price">{amount}{per && <small>/{per}</small>}</div>
                  <ul>{p.items.map((it) => <li key={it}><Icon name="check" size={16} stroke={2.4} />{it}</li>)}</ul>
                  <Link to="/signup" className={'btn block' + (i === 1 ? '' : ' ghost')}>শুরু করুন</Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* প্রশ্নোত্তর */}
      <section className="section alt">
        <div className="container faq-wrap">
          <div>
            <span className="eyebrow">প্রশ্নোত্তর</span>
            <h2>যা সবাই জানতে চান</h2>
            <p className="section-sub left">আরও প্রশ্ন থাকলে ডেমো সাইটগুলো ঘুরে দেখুন, রোগী কী দেখবেন সেটা সেখানেই বোঝা যায়।</p>
            <div className="faq-cats">
              {CATEGORIES.slice(0, 6).map((c) => <Link key={c.key} to={'/explore?cat=' + c.key} className="mini-chip"><Icon name={CAT_ICON[c.key]} size={14} />{c.label}</Link>)}
            </div>
          </div>
          <Faqs items={FAQ} />
        </div>
      </section>

      {/* শেষ ডাক */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <div>
              <h2>আজই আপনার চেম্বারের সাইট চালু করুন</h2>
              <p>প্রথম ৩০ দিন ফ্রি। এখন ডেমো পর্যায়ে, নিবন্ধনের ডাটা শুধু আপনার ব্রাউজারে থাকে।</p>
            </div>
            <div className="cta-actions">
              <Link to="/signup" className="btn btn-lg light">ফ্রি শুরু করুন<Icon name="arrow-right" size={18} /></Link>
              <Link to="/explore" className="btn btn-lg outline-light">ডাক্তার খুঁজুন</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
