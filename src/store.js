// ডেমো ডাটা স্তর: সব কিছু ব্রাউজারের localStorage-এ থাকে।
// পরে এই ফাইলের ফাংশনগুলো ডাটাবেস (Supabase / Cloudflare D1) কল দিয়ে বদলানো হবে,
// বাকি অ্যাপ একই থাকবে।
import { uid, today, isoDate } from './utils.js'
import { DEMO_DOCTORS } from './sampleDoctors.js'

const SITES_KEY = 'cs_sites_v1'
const BOOKINGS_KEY = 'cs_bookings_v1'

const SAMPLE_SITES = [
  {
    id: 's1', kind: 'doctor', slug: 'dr-sample-medicine', sample: true, demo: true, category: 'medicine', theme: 'clean', photo: import.meta.env.BASE_URL + 'demo/medicine.jpg',
    name: 'ডাঃ মাহমুদুল হাসান', degrees: 'এমবিবিএস, এফসিপিএস (মেডিসিন), এমডি (ইন্টারনাল মেডিসিন)',
    designation: 'সহকারী অধ্যাপক, মেডিসিন বিভাগ', specialty: 'মেডিসিন, ডায়াবেটিস ও থাইরয়েড বিশেষজ্ঞ',
    workplace: 'করতোয়া মেডিকেল কলেজ হাসপাতাল (ডেমো), বগুড়া', bmdc: 'ডেমো-১০০০', verified: false,
    experienceYears: 12, phone: '01700000000', whatsapp: '01700000000',
    about: 'ডায়াবেটিস, উচ্চ রক্তচাপ, থাইরয়েড আর বয়স্কদের দীর্ঘমেয়াদি রোগের চিকিৎসা দেন। রোগীকে সময় নিয়ে বুঝিয়ে বলেন, আর ওষুধের পাশাপাশি খাবার ও জীবনযাপনের পরামর্শ দেন।',
    forWhom: 'প্রাপ্তবয়স্ক ও বয়স্ক রোগী',
    languages: 'বাংলা, ইংরেজি',
    treats: ['ডায়াবেটিস', 'উচ্চ রক্তচাপ', 'থাইরয়েড', 'জ্বর ও সংক্রমণ', 'গ্যাস্ট্রিক ও লিভার', 'হৃদরোগের ঝুঁকি', 'বয়স্কদের যত্ন'],
    education: [
      { title: 'এফসিপিএস (মেডিসিন)', place: 'বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস' },
      { title: 'এমবিবিএস', place: 'রাজশাহী মেডিকেল কলেজ' },
    ],
    rating: 4.8, ratingCount: 124, patientsSeen: 9000,
    reviews: [
      { name: 'রা. হ.', area: 'শেরপুর', stars: 5, text: 'সময় নিয়ে সব প্রশ্নের উত্তর দিয়েছেন। অনলাইনে সিরিয়াল নিয়ে গিয়েছিলাম, বেশি বসতে হয়নি।' },
      { name: 'ম. আ.', area: 'সাতমাথা', stars: 5, text: 'আম্মার ডায়াবেটিস এখন নিয়ন্ত্রণে। খাবারের তালিকা খুব কাজে লেগেছে।' },
      { name: 'শা. ই.', area: 'শিবগঞ্জ', stars: 4, text: 'ডাক্তার ভালো, চেম্বারে একটু ভিড় থাকে। সিরিয়ালের সময়টা আগে জানলে সুবিধা হয়।' },
    ],
    faqs: [
      { q: 'অনলাইনে সিরিয়াল নিলে কি টাকা লাগে?', a: 'না। ফি চেম্বারে দেখানোর সময় দেবেন।' },
      { q: 'কখন চেম্বারে যাব?', a: 'সিরিয়াল নেওয়ার পর আনুমানিক সময় দেখাবে। তার ১৫ মিনিট আগে আসুন।' },
      { q: 'রিপোর্ট দেখাতে কত ফি?', a: 'আগের দেখানোর ৩০ দিনের মধ্যে রিপোর্ট দেখালে পুরনো রোগীর ফি।' },
      { q: 'সিরিয়াল বাতিল করব কীভাবে?', a: 'চেম্বারের সিরিয়াল নম্বরে ফোন করে বুকিং কোড বলুন।' },
    ],
    chambers: [
      { id: 'c1', name: 'সিটি ডায়াগনস্টিক সেন্টার (ডেমো)', address: 'সাতমাথা, বগুড়া', days: [6, 0, 1, 2, 3], start: '17:00', end: '21:00', fee: 600, oldFee: 400, serialPhone: '01700000001', dailyLimit: 30, avgMinutes: 8, room: 'দোতলা, ২০৩ নম্বর কক্ষ' },
      { id: 'c2', name: 'শেরপুর রোড ক্লিনিক (ডেমো)', address: 'শেরপুর রোড, বগুড়া', days: [4], start: '15:00', end: '19:00', fee: 600, oldFee: 400, serialPhone: '01700000002', dailyLimit: 20, avgMinutes: 10 },
    ],
  },
  {
    id: 's2', kind: 'doctor', slug: 'dr-sample-child', sample: true, demo: true, category: 'child', theme: 'green', photo: import.meta.env.BASE_URL + 'demo/child.jpg',
    name: 'ডাঃ নুসরাত জাহান', degrees: 'এমবিবিএস, ডিসিএইচ, এমডি (শিশু)',
    designation: 'কনসালটেন্ট, শিশু বিভাগ', specialty: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    workplace: 'করতোয়া মেডিকেল কলেজ হাসপাতাল (ডেমো), বগুড়া', bmdc: 'ডেমো-১০০১', verified: false,
    experienceYears: 8, phone: '01700000003', whatsapp: '',
    about: 'নবজাতক ও শিশুদের জ্বর, ঠান্ডা-কাশি, পুষ্টি ও টিকা নিয়ে পরামর্শ দেন। বাবা-মাকে শিশুর যত্নের সহজ নিয়ম বুঝিয়ে দেন।',
    forWhom: 'নবজাতক থেকে ১৫ বছর বয়সী শিশু',
    languages: 'বাংলা',
    treats: ['নবজাতকের যত্ন', 'জ্বর ও ঠান্ডা-কাশি', 'নিউমোনিয়া', 'ডায়রিয়া', 'পুষ্টি ও বৃদ্ধি', 'টিকা পরামর্শ'],
    education: [
      { title: 'এমডি (শিশু)', place: 'বিএসএমএমইউ, ঢাকা' },
      { title: 'ডিসিএইচ (শিশু স্বাস্থ্য)', place: 'ঢাকা বিশ্ববিদ্যালয়' },
      { title: 'এমবিবিএস', place: 'রংপুর মেডিকেল কলেজ' },
    ],
    rating: 4.9, ratingCount: 86, patientsSeen: 6000,
    reviews: [
      { name: 'ফা. খ.', area: 'জলেশ্বরীতলা', stars: 5, text: 'বাচ্চার সাথে খুব আন্তরিক। ওষুধ কম দেন, বুঝিয়ে বলেন।' },
      { name: 'সা. র.', area: 'নামাজগড়', stars: 5, text: 'রাতে অনলাইনে সিরিয়াল নিয়েছিলাম, পরদিন সময়মতো দেখাতে পেরেছি।' },
    ],
    faqs: [
      { q: 'শিশুর টিকার কার্ড আনতে হবে?', a: 'হ্যাঁ, টিকার কার্ড আর আগের প্রেসক্রিপশন সাথে আনুন।' },
      { q: 'অনলাইনে সিরিয়াল নিলে কি টাকা লাগে?', a: 'না। ফি চেম্বারে দেবেন।' },
    ],
    chambers: [
      { id: 'c3', name: 'শিশু কেয়ার চেম্বার (ডেমো)', address: 'জলেশ্বরীতলা, বগুড়া', days: [6, 0, 1, 2, 3, 4], start: '16:00', end: '20:00', fee: 500, oldFee: 300, serialPhone: '01700000004', dailyLimit: 25, avgMinutes: 9 },
    ],
  },
  {
    id: 's3', kind: 'clinic', slug: 'sample-clinic', sample: true, demo: true, theme: 'navy',
    name: 'নমুনা হেলথ কেয়ার ক্লিনিক', tagline: 'বিশেষজ্ঞ ডাক্তারের সিরিয়াল আর পরীক্ষা এক জায়গায়',
    address: 'থানা রোড, বগুড়া', phone: '01700000005', hours: 'প্রতিদিন সকাল ৯টা – রাত ১০টা',
    about: 'এটি একটি নমুনা ক্লিনিক। এখানে বিশেষজ্ঞ ডাক্তারদের চেম্বার, প্যাথলজি, আল্ট্রাসনোগ্রাম আর এক্স-রের ব্যবস্থা আছে। রিপোর্ট সাধারণত একই দিনে দেওয়া হয়।',
    emergencyPhone: '01700000006',
    rating: 4.7, ratingCount: 210,
    highlights: ['একই দিনে বেশিরভাগ রিপোর্ট', 'নারী টেকনোলজিস্ট আছেন', 'নিচতলায় হুইলচেয়ার', 'পাশেই পার্কিং'],
    services: [
      { name: 'সিবিসি (CBC)', price: 400, group: 'রক্ত পরীক্ষা', time: 'একই দিন' },
      { name: 'ব্লাড সুগার (খালি পেটে)', price: 150, group: 'রক্ত পরীক্ষা', time: '২ ঘণ্টা' },
      { name: 'এইচবিএ১সি (HbA1c)', price: 900, group: 'রক্ত পরীক্ষা', time: 'একই দিন' },
      { name: 'লিপিড প্রোফাইল', price: 1000, group: 'রক্ত পরীক্ষা', time: 'একই দিন' },
      { name: 'সিরাম ক্রিয়েটিনিন', price: 400, group: 'রক্ত পরীক্ষা', time: 'একই দিন' },
      { name: 'টিএসএইচ (থাইরয়েড)', price: 800, group: 'রক্ত পরীক্ষা', time: 'পরদিন' },
      { name: 'ইউরিন আর/ই', price: 250, group: 'প্রস্রাব ও অন্যান্য', time: '২ ঘণ্টা' },
      { name: 'ইসিজি', price: 400, group: 'হৃদযন্ত্র', time: 'সাথে সাথে' },
      { name: 'আল্ট্রাসনোগ্রাম (পেট)', price: 1200, group: 'ইমেজিং', time: '১ ঘণ্টা' },
      { name: 'আল্ট্রাসনোগ্রাম (গর্ভাবস্থা)', price: 1200, group: 'ইমেজিং', time: '১ ঘণ্টা' },
      { name: 'এক্স-রে (বুক)', price: 500, group: 'ইমেজিং', time: '১ ঘণ্টা' },
    ],
    reviews: [
      { name: 'আ. ক.', area: 'থানা রোড', stars: 5, text: 'সিরিয়াল অনলাইনে নিয়েছিলাম, রিসেপশনে নাম বলতেই পেয়ে গেলাম। রিপোর্টও বিকেলে পেয়েছি।' },
      { name: 'নু. জা.', area: 'মালতিনগর', stars: 4, text: 'গাইনি ডাক্তার খুব ভালো। শুক্রবার একটু ভিড় থাকে।' },
    ],
    faqs: [
      { q: 'রিপোর্ট কখন পাব?', a: 'বেশিরভাগ রক্ত পরীক্ষার রিপোর্ট একই দিনে। প্রতিটা পরীক্ষার পাশে সময় লেখা আছে।' },
      { q: 'খালি পেটে আসতে হবে কোন পরীক্ষায়?', a: 'ব্লাড সুগার (খালি পেটে) আর লিপিড প্রোফাইলে ৮–১০ ঘণ্টা না খেয়ে আসুন।' },
      { q: 'অনলাইনে সিরিয়াল নিলে কি টাকা লাগে?', a: 'না। ফি রিসেপশনে দেবেন।' },
    ],
    doctors: [
      { id: 'd1', name: 'ডাঃ রফিকুল আলম', photo: import.meta.env.BASE_URL + 'demo/ortho.jpg', profile: 'dr-demo-ortho', degrees: 'এমবিবিএস, এমএস (অর্থো)', specialty: 'হাড় ও জোড়া বিশেষজ্ঞ', dept: 'হাড় ও জোড়া', days: [6, 1, 3], start: '16:00', end: '20:00', fee: 700, dailyLimit: 25, avgMinutes: 10, room: '১০২' },
      { id: 'd2', name: 'ডাঃ শারমিন সুলতানা', photo: import.meta.env.BASE_URL + 'demo/gynae.jpg', profile: 'dr-demo-gynae', degrees: 'এমবিবিএস, এফসিপিএস (গাইনি)', specialty: 'গাইনি ও প্রসূতি বিশেষজ্ঞ', dept: 'গাইনি', days: [0, 2, 4], start: '15:00', end: '19:00', fee: 700, dailyLimit: 20, avgMinutes: 12, room: '১০৪' },
      { id: 'd3', name: 'ডাঃ মাহমুদুল হাসান', photo: import.meta.env.BASE_URL + 'demo/medicine.jpg', profile: 'dr-sample-medicine', degrees: 'এমবিবিএস, এফসিপিএস (মেডিসিন)', specialty: 'মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ', dept: 'মেডিসিন', days: [0, 1, 2, 3, 4, 5, 6], start: '09:00', end: '13:00', fee: 300, dailyLimit: 40, avgMinutes: 6, room: '১০১' },
      { id: 'd4', name: 'ডাঃ নুসরাত জাহান', photo: import.meta.env.BASE_URL + 'demo/child.jpg', profile: 'dr-sample-child', degrees: 'এমবিবিএস, ডিসিএইচ', specialty: 'শিশু রোগ বিশেষজ্ঞ', dept: 'শিশু', days: [6, 0, 1, 2, 3], start: '17:00', end: '21:00', fee: 600, dailyLimit: 25, avgMinutes: 9, room: '১০৩' },
    ],
  },
]

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
const write = (key, val) => localStorage.setItem(key, JSON.stringify(val))

function userSites() {
  return read(SITES_KEY, [])
}

export function listSites() {
  return [...userSites(), ...SAMPLE_SITES.slice(0, 2), ...DEMO_DOCTORS, ...SAMPLE_SITES.slice(2)]
}

export function getSite(slug) {
  return listSites().find((s) => s.slug === slug) || null
}

export function slugTaken(slug) {
  return listSites().some((s) => s.slug === slug)
}

export function saveSite(site) {
  if (site.sample) throw new Error('নমুনা সাইট বদলানো যায় না')
  const sites = userSites()
  const i = sites.findIndex((s) => s.id === site.id)
  if (i >= 0) sites[i] = site
  else sites.unshift({ ...site, id: site.id || uid(), createdAt: new Date().toISOString() })
  write(SITES_KEY, sites)
  return site
}

// সিরিয়ালের "কোথায়": ডাক্তারের চেম্বার আইডি বা ক্লিনিকের ডাক্তার আইডি
export function slotsOf(site) {
  return site.kind === 'doctor' ? site.chambers || [] : site.doctors || []
}

function allBookings() {
  return read(BOOKINGS_KEY, [])
}

export function listBookings(siteSlug, { date, slotId } = {}) {
  return allBookings()
    .filter((b) => b.siteSlug === siteSlug && (!date || b.date === date) && (!slotId || b.slotId === slotId))
    .sort((a, b) => a.serial - b.serial)
}

// নমুনা সাইটে আগে থেকে কিছু সিরিয়াল নেওয়া আছে ধরে নেওয়া হয়, যাতে ডেমো আসল দেখায়।
function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h)
}
export function seededCount(siteSlug, slot, date) {
  const site = getSite(siteSlug)
  if (!site?.sample || !slot?.dailyLimit) return 0
  const t = today()
  const daysAhead = Math.round((new Date(date + 'T00:00:00') - new Date(t + 'T00:00:00')) / 86400000)
  if (daysAhead < 0) return 0
  const base = daysAhead === 0 ? 0.55 : daysAhead === 1 ? 0.35 : daysAhead < 4 ? 0.2 : 0.08
  const jitter = (hash(siteSlug + slot.id + date) % 100) / 100
  return Math.min(slot.dailyLimit - 2, Math.floor(slot.dailyLimit * (base + jitter * 0.2)))
}

export function countActive(siteSlug, slotId, date) {
  const site = getSite(siteSlug)
  const slot = site ? slotsOf(site).find((s) => s.id === slotId) : null
  const real = listBookings(siteSlug, { date, slotId }).filter((b) => b.status !== 'cancelled').length
  return real + seededCount(siteSlug, slot, date)
}

// সিরিয়াল নম্বর থেকে আনুমানিক সময় (HH:MM)
export function estTime(slot, serial) {
  const [h, m] = slot.start.split(':').map(Number)
  const mins = h * 60 + m + (serial - 1) * (slot.avgMinutes || 10)
  return String(Math.floor(mins / 60) % 24).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0')
}

// এখন কত নম্বর চলছে (নমুনা: সময় দেখে হিসাব; আসল: ড্যাশবোর্ডে "দেখা শেষ" গুনে)
export function nowServing(site, slot, date) {
  if (date !== today() || !slot.days.includes(new Date().getDay())) return null
  const now = new Date()
  const mins = now.getHours() * 60 + now.getMinutes()
  const [sh, sm] = slot.start.split(':').map(Number)
  const [eh, em] = slot.end.split(':').map(Number)
  if (mins < sh * 60 + sm) return { state: 'notyet' }
  if (mins > eh * 60 + em) return { state: 'over' }
  const done = listBookings(site.slug, { date, slotId: slot.id }).filter((b) => b.status === 'seen').length
  const byClock = Math.floor((mins - (sh * 60 + sm)) / (slot.avgMinutes || 10)) + 1
  const n = site.sample ? Math.min(byClock, countActive(site.slug, slot.id, date) || 1) : done + 1
  return { state: 'running', number: n }
}

// আজ বসেন কি না, না হলে পরের দিন কবে
export function availability(slot) {
  const now = new Date()
  const mins = now.getHours() * 60 + now.getMinutes()
  const [eh, em] = slot.end.split(':').map(Number)
  for (let i = 0; i < 8; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    if (!slot.days.includes(d.getDay())) continue
    if (i === 0 && mins > eh * 60 + em) continue
    return { daysAhead: i, date: isoDate(d) }
  }
  return null
}

export function createBooking({ site, slotId, date, name, phone, age, gender, patientType, source = 'web' }) {
  const slot = slotsOf(site).find((s) => s.id === slotId)
  if (!slot) throw new Error('চেম্বার পাওয়া যায়নি')
  const all = allBookings()
  const sameDay = all.filter((b) => b.siteSlug === site.slug && b.slotId === slotId && b.date === date)
  const active = sameDay.filter((b) => b.status !== 'cancelled').length + seededCount(site.slug, slot, date)
  if (slot.dailyLimit && active >= slot.dailyLimit) throw new Error('এই দিনের সিরিয়াল পূর্ণ হয়ে গেছে')
  const digits = String(phone).replace(/\D/g, '').slice(-11)
  if (sameDay.some((b) => b.phone === digits && b.name.trim() === name.trim() && b.status !== 'cancelled')) {
    throw new Error('এই নাম ও নম্বরে এই দিনে আগেই সিরিয়াল নেওয়া আছে')
  }
  const serial = Math.max(sameDay.reduce((m, b) => Math.max(m, b.serial), 0), seededCount(site.slug, slot, date)) + 1
  const booking = {
    id: uid(),
    code: Math.random().toString(36).slice(2, 7).toUpperCase(),
    siteSlug: site.slug, slotId, date, serial,
    name: name.trim(), phone: digits, age: age || '', gender: gender || '', patientType: patientType || 'new',
    status: 'booked', source, createdAt: new Date().toISOString(),
  }
  all.push(booking)
  write(BOOKINGS_KEY, all)
  return booking
}

export function setBookingStatus(id, status) {
  const all = allBookings()
  const b = all.find((x) => x.id === id)
  if (b) {
    b.status = status
    b.updatedAt = new Date().toISOString()
    write(BOOKINGS_KEY, all)
  }
  return b
}

export function findBooking(siteSlug, code) {
  return allBookings().find((b) => b.siteSlug === siteSlug && b.code === String(code).trim().toUpperCase()) || null
}

// কোড বা মোবাইল নম্বর দিয়ে নিজের সিরিয়াল খোঁজা (আজ ও সামনের)
export function lookupBookings(siteSlug, query) {
  const q = String(query || '').trim()
  if (!q) return []
  const digits = q.replace(/\D/g, '').slice(-11)
  const t = today()
  return allBookings()
    .filter((b) => b.siteSlug === siteSlug && b.date >= t &&
      (b.code === q.toUpperCase() || (digits.length >= 10 && b.phone.endsWith(digits.slice(-10)))))
    .sort((a, b) => (a.date + String(a.serial).padStart(3, '0')).localeCompare(b.date + String(b.serial).padStart(3, '0')))
}

export { today, isoDate }
