import { bn } from '../utils.js'
import Icon from './Icon.jsx'

export function Stars({ value = 0, count, small }) {
  const full = Math.round(value)
  return (
    <span className={'stars' + (small ? ' small' : '')} aria-label={`${bn(value)} তারা`}>
      <span className="stars-icons">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 24 24" width={small ? 14 : 16} height={small ? 14 : 16} className={i < full ? 'on' : 'off'} aria-hidden="true">
            <path d="M12 2.5l2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.5 9.4l6.6-1z" fill="currentColor" />
          </svg>
        ))}
      </span>
      {value ? <b>{bn(value.toFixed(1))}</b> : null}
      {count ? <span className="muted">({bn(count)} জন রোগীর মত)</span> : null}
    </span>
  )
}

export function Reviews({ items = [] }) {
  if (!items.length) return null
  return (
    <div className="reviews">
      {items.map((r, i) => (
        <figure className="review" key={i}>
          <div className="review-top">
            <Stars value={r.stars} small />
            <Icon name="quote" size={22} className="review-quote" stroke={1.5} />
          </div>
          <blockquote>{r.text}</blockquote>
          <figcaption>
            <span className="review-av">{r.name.slice(0, 1)}</span>
            <span><b>{r.name}</b><small>{r.area} · যাচাই করা রোগী</small></span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Faqs({ items = [] }) {
  if (!items.length) return null
  return (
    <div className="faqs">
      {items.map((f, i) => (
        <details className="faq" key={i}>
          <summary>{f.q}<Icon name="chevron-down" size={18} className="faq-chev" /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export const tel = (p) => 'tel:' + String(p || '').replace(/\D/g, '')
export const wa = (p) => 'https://wa.me/88' + String(p || '').replace(/\D/g, '').replace(/^88/, '')
export const mapUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q)

// মোবাইলে নিচে সবসময় দেখা যায় এমন বার
export function StickyBar({ onBook, phone, bookLabel = 'সিরিয়াল নিন' }) {
  return (
    <div className="sticky-bar">
      {phone && <a className="btn ghost" href={tel(phone)} aria-label="কল করুন"><Icon name="phone" size={18} />কল</a>}
      <button className="btn grow" onClick={onBook}><Icon name="calendar-check" size={18} />{bookLabel}</button>
    </div>
  )
}

// HashRouter-এ #anchor লিংক রুট বদলে দেয়, তাই স্ক্রল করে যাওয়ার জন্য এটা
export function Jump({ to, className, children }) {
  return (
    <a href={'#' + to} className={className} onClick={(e) => {
      e.preventDefault()
      const el = to === 'top' ? document.body : document.getElementById(to)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }}>{children}</a>
  )
}

// সেকশনের শিরোনাম: ছোট লেবেল, বড় হেডিং, নিচে এক লাইন
export function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <div className={'section-head-x' + (center ? ' center' : '')}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}
