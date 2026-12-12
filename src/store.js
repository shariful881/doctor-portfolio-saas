// ডেমো ডাটা স্তর: সব কিছু ব্রাউজারের localStorage-এ থাকে।
// পরে এই ফাইলের ফাংশনগুলো ডাটাবেস (Supabase / Cloudflare D1) কল দিয়ে বদলানো হবে,
// বাকি অ্যাপ একই থাকবে।
import { uid, today, isoDate } from './utils.js'

const SITES_KEY = 'cs_sites_v1'
const BOOKINGS_KEY = 'cs_bookings_v1'

const SAMPLE_SITES = [
  {
    id: 's1', kind: 'doctor', slug: 'dr-sample-medicine', sample: true, theme: 'clean',
    name: 'ডাঃ নমুনা রহমান', degrees: 'এমবিবিএস, এফসিপিএস (মেডিসিন)',
    designation: 'সহকারী অধ্যাপক, মেডিসিন বিভাগ', specialty: 'মেডিসিন বিশেষজ্ঞ',
    workplace: 'নমুনা মেডিকেল কলেজ হাসপাতাল, বগুড়া', bmdc: 'A-00000', verified: false,
    experienceYears: 12, phone: '01700000000', whatsapp: '01700000000',
    about: 'এটি একটি নমুনা প্রোফাইল। ডায়াবেটিস, উচ্চ রক্তচাপ, জ্বর, গ্যাস্ট্রিক ও বয়স্কদের নানা সমস্যার চিকিৎসা দেন।',
    treats: ['ডায়াবেটিস', 'উচ্চ রক্তচাপ', 'থাইরয়েড', 'জ্বর ও সংক্রমণ', 'গ্যাস্ট্রিক ও লিভার'],
    chambers: [
      { id: 'c1', name: 'নমুনা ডায়াগনস্টিক সেন্টার', address: 'সাতমাথা, বগুড়া', days: [6, 0, 1, 2, 3], start: '17:00', end: '21:00', fee: 600, oldFee: 400, serialPhone: '01700000001', dailyLimit: 30 },
      { id: 'c2', name: 'নমুনা ক্লিনিক', address: 'শেরপুর রোড, বগুড়া', days: [4], start: '15:00', end: '19:00', fee: 600, oldFee: 400, serialPhone: '01700000002', dailyLimit: 20 },
    ],
  },
  {
    id: 's2', kind: 'doctor', slug: 'dr-sample-child', sample: true, theme: 'green',
    name: 'ডাঃ নমুনা আক্তার', degrees: 'এমবিবিএস, ডিসিএইচ',
    designation: 'শিশু রোগ বিশেষজ্ঞ', specialty: 'শিশু রোগ বিশেষজ্ঞ',
    workplace: 'নমুনা শিশু হাসপাতাল, বগুড়া', bmdc: 'A-00001', verified: false,
    experienceYears: 8, phone: '01700000003', whatsapp: '',
    about: 'এটি একটি নমুনা প্রোফাইল। নবজাতক ও শিশুদের জ্বর, ঠান্ডা-কাশি, পুষ্টি ও টিকা নিয়ে পরামর্শ দেন।',
    treats: ['নবজাতকের যত্ন', 'জ্বর ও ঠান্ডা-কাশি', 'পুষ্টি ও বৃদ্ধি', 'টিকা পরামর্শ'],
    chambers: [
      { id: 'c3', name: 'নমুনা চাইল্ড কেয়ার চেম্বার', address: 'জলেশ্বরীতলা, বগুড়া', days: [6, 0, 1, 2, 3, 4], start: '16:00', end: '20:00', fee: 500, oldFee: 300, serialPhone: '01700000004', dailyLimit: 25 },
    ],
  },
  {
    id: 's3', kind: 'clinic', slug: 'sample-clinic', sample: true, theme: 'navy',
    name: 'নমুনা হেলথ কেয়ার ক্লিনিক', tagline: 'বিশেষজ্ঞ ডাক্তারের সিরিয়াল আর পরীক্ষা এক জায়গায়',
    address: 'থানা রোড, বগুড়া', phone: '01700000005', hours: 'প্রতিদিন সকাল ৯টা – রাত ১০টা',
    about: 'এটি একটি নমুনা ক্লিনিক। এখানে বিশেষজ্ঞ ডাক্তারদের চেম্বার আর সাধারণ পরীক্ষার ব্যবস্থা আছে।',
    services: [
      { name: 'সিবিসি (CBC)', price: 400 }, { name: 'ব্লাড সুগার', price: 150 }, { name: 'ইসিজি', price: 400 },
      { name: 'আল্ট্রাসনোগ্রাম (পেট)', price: 1200 }, { name: 'এক্স-রে (বুক)', price: 500 },
    ],
    doctors: [
      { id: 'd1', name: 'ডাঃ নমুনা হোসেন', degrees: 'এমবিবিএস, এমএস (অর্থো)', specialty: 'হাড় ও জোড়া বিশেষজ্ঞ', days: [6, 1, 3], start: '16:00', end: '20:00', fee: 700, dailyLimit: 25 },
      { id: 'd2', name: 'ডাঃ নমুনা খাতুন', degrees: 'এমবিবিএস, এফসিপিএস (গাইনি)', specialty: 'গাইনি ও প্রসূতি বিশেষজ্ঞ', days: [0, 2, 4], start: '15:00', end: '19:00', fee: 700, dailyLimit: 20 },
      { id: 'd3', name: 'ডাঃ নমুনা ইসলাম', degrees: 'এমবিবিএস', specialty: 'সাধারণ চিকিৎসক', days: [0, 1, 2, 3, 4, 5, 6], start: '09:00', end: '13:00', fee: 300, dailyLimit: 40 },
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
  return [...userSites(), ...SAMPLE_SITES]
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

export function countActive(siteSlug, slotId, date) {
  return listBookings(siteSlug, { date, slotId }).filter((b) => b.status !== 'cancelled').length
}

export function createBooking({ site, slotId, date, name, phone, age, gender, patientType, source = 'web' }) {
  const slot = slotsOf(site).find((s) => s.id === slotId)
  if (!slot) throw new Error('চেম্বার পাওয়া যায়নি')
  const all = allBookings()
  const sameDay = all.filter((b) => b.siteSlug === site.slug && b.slotId === slotId && b.date === date)
  const active = sameDay.filter((b) => b.status !== 'cancelled').length
  if (slot.dailyLimit && active >= slot.dailyLimit) throw new Error('এই দিনের সিরিয়াল পূর্ণ হয়ে গেছে')
  const digits = String(phone).replace(/\D/g, '').slice(-11)
  if (sameDay.some((b) => b.phone === digits && b.name.trim() === name.trim() && b.status !== 'cancelled')) {
    throw new Error('এই নাম ও নম্বরে এই দিনে আগেই সিরিয়াল নেওয়া আছে')
  }
  const serial = sameDay.reduce((m, b) => Math.max(m, b.serial), 0) + 1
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

export { today, isoDate }
