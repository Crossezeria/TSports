import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/data/site'
import { CATEGORIES } from '@/lib/data/categories'
import { PRODUCTS } from '@/lib/data/products'
import { ARTICLES } from '@/lib/data/articles'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url
  const now = new Date()
  const staticPages = ['', '/about', '/shop', '/services', '/contact', '/faq', '/blog', '/legal/privacy', '/legal/terms']
    .map(p => ({ url: `${base}${p}`, lastModified: now, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 }))
  const categoryPages = CATEGORIES.map(c => ({ url: `${base}/shop/${c.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 }))
  const productPages = PRODUCTS.map(p => ({ url: `${base}/shop/${p.category}/${p.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 }))
  const articlePages = ARTICLES.map(a => ({ url: `${base}/blog/${a.slug}`, lastModified: new Date(a.date), changeFrequency: 'monthly' as const, priority: 0.6 }))
  return [...staticPages, ...categoryPages, ...productPages, ...articlePages]
}
