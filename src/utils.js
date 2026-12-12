const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
export const bn = (v) => String(v ?? '').replace(/[0-9]/g, (d) => BN[d])

export const DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
export const DAYS_SHORT = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি']
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']

export function fmtTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  let part = 'রাত'
  if (h >= 5 && h < 12) part = 'সকাল'
  else if (h >= 12 && h < 15) part = 'দুপুর'
  else if (h >= 15 && h < 18) part = 'বিকাল'
  else if (h >= 18 && h < 20) part = 'সন্ধ্যা'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${part} ${bn(h12)}${m ? ':' + bn(String(m).padStart(2, '0')) : 'টা'}`
}

export const fmtRange = (a, b) => `${fmtTime(a)} – ${fmtTime(b)}`

export function fmtDays(days = []) {
  if (days.length === 7) return 'প্রতিদিন'
  if (days.length === 6 && !days.includes(5)) return 'শুক্রবার ছাড়া প্রতিদিন'
  return [...days].sort().map((d) => DAYS_SHORT[d]).join(', ')
}

// স্থানীয় তারিখ YYYY-MM-DD
export function isoDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
export const today = () => isoDate(new Date())

export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00')
  return `${DAYS[d.getDay()]}, ${bn(d.getDate())} ${MONTHS[d.getMonth()]}`
}

// সামনের n দিনের মধ্যে যে দিনগুলোতে বসেন
export function nextDates(days, n = 14) {
  const out = []
  const now = new Date()
  for (let i = 0; i < n; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    if (days.includes(d.getDay())) out.push(isoDate(d))
  }
  return out
}

export function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
}

export const initials = (name = '') =>
  name.replace(/^(ডাঃ|ডা\.|ডাক্তার|Dr\.?)\s*/i, '').trim().slice(0, 1) || '+'

export const uid = () => Math.random().toString(36).slice(2, 10)

export function validBdPhone(p) {
  const s = String(p || '').replace(/[\s-]/g, '').replace(/^\+?88/, '')
  return /^01[3-9]\d{8}$/.test(s)
}
