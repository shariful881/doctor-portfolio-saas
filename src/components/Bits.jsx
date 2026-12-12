import { bn } from '../utils.js'

export function Stars({ value = 0, count, small }) {
  const full = Math.round(value)
  return (
    <span className={'stars' + (small ? ' small' : '')} aria-label={`${bn(value)} তারা`}>
      <span className="stars-icons">{'★★★★★'.slice(0, full)}<span className="stars-off">{'★★★★★'.slice(full)}</span></span>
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
        <figure className="card review" key={i}>
          <Stars value={r.stars} small />
          <blockquote>{r.text}</blockquote>
          <figcaption className="muted small">{r.name}, {r.area} · যাচাই করা রোগী</figcaption>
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
          <summary>{f.q}</summary>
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
      {phone && <a className="btn ghost" href={tel(phone)} aria-label="কল করুন">📞 কল</a>}
      <button className="btn grow" onClick={onBook}>{bookLabel}</button>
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
