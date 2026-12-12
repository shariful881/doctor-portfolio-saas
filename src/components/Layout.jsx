import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { PLATFORM_NAME, PLATFORM_TAGLINE, DEMO_MODE } from '../config.js'
import Icon, { Logo } from './Icon.jsx'
import { bn } from '../utils.js'
import { tel } from './Bits.jsx'

export function DemoBanner() {
  if (!DEMO_MODE) return null
  return (
    <div className="demo-banner">
      <div className="container demo-banner-row">
        <Icon name="info" size={15} />
        <span>ডেমো সংস্করণ: নতুন সাইট আর সিরিয়াল শুধু এই ব্রাউজারে জমা থাকে।</span>
      </div>
    </div>
  )
}

export function Brand() {
  return (
    <Link to="/" className="brand">
      <Logo />
      <span className="brand-text">{PLATFORM_NAME}</span>
    </Link>
  )
}

export function PlatformHeader() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="container header-row">
        <Brand />
        <nav className="main-nav">
          <NavLink to="/explore">ডাক্তার খুঁজুন</NavLink>
          <NavLink to="/c/sample-clinic">ক্লিনিকের ডেমো</NavLink>
          <NavLink to="/dashboard/dr-sample-medicine">ড্যাশবোর্ড ডেমো</NavLink>
        </nav>
        <div className="header-actions">
          <Link to="/signup" className="btn btn-sm">ফ্রি শুরু করুন</Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="মেনু" aria-expanded={open}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu" onClick={close}>
          <NavLink to="/explore"><Icon name="search" size={18} />ডাক্তার খুঁজুন</NavLink>
          <NavLink to="/c/sample-clinic"><Icon name="hospital" size={18} />ক্লিনিকের ডেমো</NavLink>
          <NavLink to="/dashboard/dr-sample-medicine"><Icon name="dashboard" size={18} />ড্যাশবোর্ড ডেমো</NavLink>
          <NavLink to="/signup"><Icon name="userplus" size={18} />নিবন্ধন করুন</NavLink>
        </div>
      )}
    </header>
  )
}

export function PlatformFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Brand />
          <p>{PLATFORM_TAGLINE}। বাংলায়, মোবাইলে আগে।</p>
          <div className="footer-badge"><Icon name="pin" size={15} />বগুড়া, বাংলাদেশ থেকে তৈরি</div>
        </div>
        <div>
          <h4>সেবা</h4>
          <Link to="/d/dr-sample-medicine">ডাক্তারের ওয়েবসাইট</Link>
          <Link to="/c/sample-clinic">ক্লিনিকের ওয়েবসাইট</Link>
          <Link to="/s/dr-sample-medicine">রোগীর লাইভ সিরিয়াল</Link>
          <Link to="/dashboard/dr-sample-medicine">রিসেপশন ড্যাশবোর্ড</Link>
        </div>
        <div>
          <h4>দেখুন</h4>
          <Link to="/explore">ডাক্তার খুঁজুন</Link>
          <Link to="/explore?cat=gynae">গাইনি বিশেষজ্ঞ</Link>
          <Link to="/explore?cat=child">শিশু বিশেষজ্ঞ</Link>
          <Link to="/explore?cat=cardio">হৃদরোগ বিশেষজ্ঞ</Link>
        </div>
        <div>
          <h4>শুরু করুন</h4>
          <Link to="/signup">ডাক্তার হিসেবে নিবন্ধন</Link>
          <Link to="/signup">ক্লিনিক হিসেবে নিবন্ধন</Link>
          <p className="footer-note">৩০ দিন ফ্রি, কোনো কার্ড লাগবে না।</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {bn(new Date().getFullYear())} {PLATFORM_NAME}</span>
        <span>ডেমো সংস্করণ · ডাক্তারের নাম ও ছবি কাল্পনিক</span>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <div className="page">
      <DemoBanner />
      <PlatformHeader />
      <main className="page-main">{children}</main>
      <PlatformFooter />
    </div>
  )
}

// ডাক্তার/ক্লিনিকের নিজের সাইটের ফুটার
export function TenantFooter({ site, places = [] }) {
  return (
    <footer className="tenant-footer">
      <div className="container tf-grid">
        <div>
          <div className="tf-name">{site.name}</div>
          <div className="tf-sub">{site.kind === 'doctor' ? site.specialty : site.tagline}</div>
          {site.phone && <a className="tf-line" href={tel(site.phone)}><Icon name="phone" size={15} />{bn(site.phone)}</a>}
        </div>
        <div>
          <h4>{site.kind === 'doctor' ? 'চেম্বার' : 'ঠিকানা'}</h4>
          {places.map((p) => <div className="tf-line" key={p}><Icon name="pin" size={15} />{p}</div>)}
        </div>
        <div>
          <h4>রোগীদের জন্য</h4>
          <Link to={'/s/' + site.slug} className="tf-line"><Icon name="hash" size={15} />আমার সিরিয়াল দেখুন</Link>
          <Link to={'/dashboard/' + site.slug} className="tf-line"><Icon name="dashboard" size={15} />{site.kind === 'doctor' ? 'চেম্বারের' : 'রিসেপশন'} ড্যাশবোর্ড</Link>
        </div>
      </div>
      <div className="container tf-bottom">
        <span>© {bn(new Date().getFullYear())} {site.name}</span>
        <span>তৈরি <Link to="/">{PLATFORM_NAME}</Link> দিয়ে · <Link to="/signup">আপনার সাইট বানান</Link></span>
      </div>
    </footer>
  )
}

// পুরনো নাম, ছোট পাতাগুলোর জন্য
export function PoweredBy() {
  return (
    <footer className="tenant-footer slim">
      <div className="container tf-bottom">
        <span>তৈরি <Link to="/">{PLATFORM_NAME}</Link> দিয়ে</span>
        <Link to="/signup">আপনার সাইট বানান</Link>
      </div>
    </footer>
  )
}
