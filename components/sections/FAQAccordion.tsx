'use client'
import { useState } from 'react'
import { FAQS } from '@/lib/data/faqs'
import type { Faq } from '@/lib/types'

export default function FAQAccordion({ items = FAQS, limit }: { items?: Faq[]; limit?: number }) {
  const [open, setOpen] = useState<number | null>(0)
  const list = limit ? items.slice(0, limit) : items
  return (
    <div className="reveal">
      {list.map((faq, i) => (
        <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '21px 0', fontSize: 14.5, fontWeight: 500, color: open === i ? 'var(--white)' : 'rgba(255,255,255,.75)', width: '100%', textAlign: 'left', minHeight: 44, gap: 16, transition: 'color .2s' }}>
            {faq.q}
            <span style={{ width: 26, height: 26, background: open === i ? 'var(--red)' : 'var(--gray-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem', color: 'var(--white)', transition: 'background .25s, transform .35s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
          </button>
          <div style={{ maxHeight: open === i ? 320 : 0, overflow: 'hidden', transition: 'max-height .45s cubic-bezier(.25,.46,.45,.94)' }}>
            <div style={{ paddingBottom: 20, fontSize: 13.5, color: 'var(--gray-light)', lineHeight: 1.8 }}>{faq.a}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
