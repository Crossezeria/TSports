export const SITE = {
  name: 'TSports',
  legalName: 'TSports Dubai',
  tagline: 'Billiard & Game Room Specialists · Dubai',
  url: 'https://www.tetsports.com',
  phone: '+971559184887',
  phoneDisplay: '+971 55 918 4887',
  email: 'info@tetsports.com',
  address: {
    line1: 'ABG 05-12, Dragon Mart 1',
    city: 'Dubai',
    country: 'UAE',
    postcode: '410932',
    full: 'ABG 05-12, Dragon Mart 1, Dubai, UAE',
  },
  hours: {
    weekday: 'Sun–Thu: 10am–10pm',
    weekend: 'Fri–Sat: 10am–11pm',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
    whatsapp: 'https://wa.me/971559184887',
  },
  stats: {
    tablesInstalled: 10000, // base; randomised client-side 10000–11000
    emirates: 7,
    countries: 60,
    warrantyYears: 1,
  },
} as const
