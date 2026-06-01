'use client'
import { useState, useEffect } from 'react'
import { SEED_REVIEWS } from '@/lib/data/reviews'
import type { Review } from '@/lib/types'
import { formatDate, initials } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS)

  useEffect(() => {
    const KEY = 'ts_reviews'
    let store: { items: Review[]; next: number } | null = null
    try { store = JSON.parse(localStorage.getItem(KEY) || 'null') } catch {}
    if (!store) store = { items: SEED_REVIEWS, next: Date.now() + 6048e5 }
    if (Date.now() >= store.next) {
      // weekly top-up via server route (keeps API key server-side)
      fetch('/api/reviews').then(r => r.ok ? r.json() : null).then(data => {
        if (data?.reviews?.length) {
          const merged = [...data.reviews, ...store!.items]
          const next = { items: merged, next: Date.now() + 6048e5 + (Math.random() - .5) * 72e6 }
          try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
          setReviews(merged)
        }
      }).catch(() => {})
    }
    setReviews(store.items)
  }, [])

  const shown = [...reviews].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 6)

  return (
    <section className="section section--alt" id="reviews">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow">Customer Stories</span>
          <h2 className="heading heading--lg" style={{ marginTop: 14 }}>What Our Customers<br /><em>Say</em></h2>
        </div>
        <style>{`
          .rv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
          @media(max-width:900px){.rv-grid{grid-template-columns:repeat(2,1fr)}}
          @media(max-width:520px){.rv-grid{grid-template-columns:1fr}}
          .rc{background:linear-gradient(145deg,rgba(28,28,32,.8),rgba(18,18,22,.95));border:1px solid rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.09);padding:clamp(18px,2.5vw,28px);transition:.25s}
          .rc:hover{border-color:rgba(255,255,255,.2);transform:translateY(-3px);box-shadow:var(--glass-inner),0 12px 36px rgba(0,0,0,.4)}
          .rc__stars{display:flex;gap:2px;margin-bottom:10px;color:var(--red)}
          .rc__tx{font-size:.875rem;color:rgba(255,255,255,.7);line-height:1.8;margin-bottom:16px;font-style:italic;font-family:var(--font-display)}
          .rc__meta{display:flex;align-items:center;gap:10px;padding-top:14px;border-top:1px solid rgba(255,255,255,.07)}
          .rc__av{width:36px;height:36px;background:var(--gray-dark);display:flex;align-items:center;justify-content:center;font-family:var(--font-numeric);color:var(--red);flex-shrink:0;font-size:.8rem}
          .rc__nm{font-size:12.5px;font-weight:600;color:var(--white)}
          .rc__loc{font-size:10.5px;color:var(--gray-light);margin-top:1px}
          .rc__dt{margin-left:auto;font-size:10px;color:var(--gray-mid)}
        `}</style>
        <div className="rv-grid">
          {shown.map(r => (
            <div key={r.id} className="rc" dir={r.lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="rc__stars">{Array.from({ length: r.rating }).map((_, i) => <Icon key={i} name="star" size={13} />)}</div>
              <div className="rc__tx">{r.text}</div>
              <div className="rc__meta">
                <div className="rc__av">{initials(r.name)}</div>
                <div><div className="rc__nm">{r.name}</div><div className="rc__loc">{r.location}</div></div>
                <div className="rc__dt">{formatDate(r.date)}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginTop: 16, fontSize: 10.5, color: 'var(--gray-mid)', gap: 6 }}>
          <span style={{ color: 'var(--red)', display: 'flex' }}><Icon name="star" size={12} /></span>
          {reviews.length} verified customer reviews
        </div>
      </div>
    </section>
  )
}
