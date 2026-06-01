// ─────────────────────────────────────────────
// Shared domain types — single source of truth
// ─────────────────────────────────────────────

export type BadgeStyle = 'red' | 'outline' | 'green' | 'amber'

export type CategorySlug =
  | 'billiard'
  | 'foosball'
  | 'table-tennis'
  | 'air-hockey'
  | 'trampolines'
  | 'accessories'

export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  tagline: string
  description: string
  heroImage: string
  thumb: string
  featured: boolean
}

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  categoryLabel: string
  specs: string
  description: string
  features: string[]
  price: number
  priceLabel: string
  priceNote?: string
  salePrice?: number
  badge?: string
  badgeStyle?: BadgeStyle
  image: string
  gallery?: string[]
  alt: string
  inStock: boolean
  dimensions?: string
}

export interface Service {
  slug: string
  num: string
  name: string
  shortDesc: string
  description: string
  priceLabel: string
  priceNote?: string
  image: string
}

export interface Faq {
  q: string
  a: string
  category?: string
}

export interface Review {
  id: number
  name: string
  location: string
  rating: number
  lang: 'en' | 'ar'
  date: string
  text: string
}

export interface Article {
  slug: string
  title: string
  excerpt: string
  body: string[]
  author: string
  date: string
  readMins: number
  category: string
  image: string
  tags: string[]
}

export interface NewsItem {
  type?: 'video'
  vid?: string
  headline: string
  summary: string
  source: string
  hoursAgo: number
  lang: 'en' | 'ar'
  image: string
}
