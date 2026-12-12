// প্ল্যাটফর্মের নাম এখানে বদলালেই পুরো সাইটে বদলাবে।
// চূড়ান্ত নাম ও ডোমেইন ঠিক হলে এই দুই লাইন বদলান।
export const PLATFORM_NAME = 'চেম্বার সাইট'
export const PLATFORM_TAGLINE = 'ডাক্তার, চেম্বার ও ছোট ক্লিনিকের নিজের ওয়েবসাইট আর অনলাইন সিরিয়াল'

// এখন ডাটা ব্রাউজারে থাকে (ডেমো)। ডাটাবেস যুক্ত হলে এটা false হবে।
export const DEMO_MODE = true

export const THEMES = {
  clean: { label: 'পরিষ্কার সাদা', primary: '#0f766e', soft: '#ccfbf1', hero: 'linear-gradient(135deg,#f0fdfa,#ffffff)' },
  navy: { label: 'গাঢ় নীল', primary: '#1e3a8a', soft: '#dbeafe', hero: 'linear-gradient(135deg,#1e3a8a,#1d4ed8)' },
  green: { label: 'নরম সবুজ', primary: '#15803d', soft: '#dcfce7', hero: 'linear-gradient(135deg,#ecfdf5,#f0fdf4)' },
  rose: { label: 'গোলাপি', primary: '#be185d', soft: '#fce7f3', hero: 'linear-gradient(135deg,#fdf2f8,#ffffff)' },
  red: { label: 'লাল', primary: '#b91c1c', soft: '#fee2e2', hero: 'linear-gradient(135deg,#fef2f2,#ffffff)' },
  violet: { label: 'বেগুনি', primary: '#6d28d9', soft: '#ede9fe', hero: 'linear-gradient(135deg,#f5f3ff,#ffffff)' },
  orange: { label: 'কমলা', primary: '#c2410c', soft: '#ffedd5', hero: 'linear-gradient(135deg,#fff7ed,#ffffff)' },
  sky: { label: 'আকাশি', primary: '#0369a1', soft: '#e0f2fe', hero: 'linear-gradient(135deg,#f0f9ff,#ffffff)' },
  amber: { label: 'সোনালি', primary: '#b45309', soft: '#fef3c7', hero: 'linear-gradient(135deg,#fffbeb,#ffffff)' },
}

export const PLANS = [
  { key: 'free', name: 'ফ্রি ট্রায়াল', price: '৳০', note: '৩০ দিন, সব ফিচার', items: ['ফ্রি সাবডোমেইন', 'অনলাইন সিরিয়াল', 'ড্যাশবোর্ড'] },
  { key: 'doctor', name: 'ডাক্তার', price: '৳৫০০/মাস', note: 'একক ডাক্তার', items: ['পোর্টফোলিও সাইট', 'একাধিক চেম্বার', 'অনলাইন সিরিয়াল', 'ফ্রি সাবডোমেইন'] },
  { key: 'doctorpro', name: 'ডাক্তার প্রো', price: '৳১,০০০/মাস', note: 'নিজের ডোমেইন সহ', items: ['নিজের ডোমেইন সংযোগ', 'SMS-এ সিরিয়াল নম্বর', 'সহকারীর লগইন'] },
  { key: 'clinic', name: 'ক্লিনিক/চেম্বার', price: '৳১,৫০০/মাস', note: 'ছোট ক্লিনিক', items: ['ক্লিনিকের ওয়েবসাইট', 'একাধিক ডাক্তারের সিরিয়াল', 'রিসেপশন ড্যাশবোর্ড', '৩ জন স্টাফ'] },
]
