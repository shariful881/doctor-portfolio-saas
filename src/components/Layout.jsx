import { Link, NavLink } from 'react-router-dom'
import { PLATFORM_NAME, DEMO_MODE } from '../config.js'

export function DemoBanner() {
  if (!DEMO_MODE) return null
  return (
    <div className="demo-banner">
      ডেমো সংস্করণ: নতুন সাইট আর সিরিয়াল শুধু এই ব্রাউজারে জমা থাকে। ডাটাবেস যুক্ত হলে সবার কাছে দেখা যাবে।
    </div>
  )
}

export function PlatformHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand">
          <span className="brand-mark">+</span>
          {PLATFORM_NAME}
        </Link>
        <nav className="nav">
          <NavLink to="/explore" className="nav-explore">ডাক্তার ও ক্লিনিক</NavLink>
          <NavLink to="/signup" className="nav-cta">ফ্রি শুরু করুন</NavLink>
        </nav>
      </div>
    </header>
  )
}

export function PlatformFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <span>© {PLATFORM_NAME}, বগুড়া</span>
        <span className="muted">ডাক্তার সিরিয়াল বগুড়ার একটি উদ্যোগ</span>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <>
      <DemoBanner />
      <PlatformHeader />
      <main>{children}</main>
      <PlatformFooter />
    </>
  )
}

// ডাক্তার/ক্লিনিকের নিজের সাইটের ফুটার: ছোট করে প্ল্যাটফর্মের নাম
export function PoweredBy() {
  return (
    <footer className="site-footer small">
      <div className="container footer-row">
        <span className="muted">এই সাইট তৈরি <Link to="/">{PLATFORM_NAME}</Link> দিয়ে</span>
        <Link to="/signup">আপনার সাইট বানান</Link>
      </div>
    </footer>
  )
}
