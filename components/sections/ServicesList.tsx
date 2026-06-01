import { SERVICES } from '@/lib/data/services'
import { waLink } from '@/lib/utils'

export default function ServicesList({ compact = false }: { compact?: boolean }) {
  return (
    <ul style={{ marginTop: compact ? 0 : 8 }}>
      {SERVICES.map(s => (
        <li key={s.slug} id={s.slug} style={{ display: 'flex', gap: 22, padding: '26px 0', borderBottom: '1px solid rgba(255,255,255,.07)' }} className="reveal">
          <div style={{ fontFamily: 'var(--font-numeric)', fontSize: '1.35rem', color: 'var(--red)', letterSpacing: '.05em', flexShrink: 0, width: 34, lineHeight: 1, paddingTop: 3 }}>{s.num}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--white)', marginBottom: 5 }}>{s.name}</div>
            <div style={{ fontSize: 13.5, color: 'var(--gray-light)', lineHeight: 1.65 }}>{s.description}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 9, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12.5, color: 'var(--red)', fontWeight: 600 }}>{s.priceLabel}</span>
              {s.priceNote && <span style={{ fontSize: 11.5, color: 'var(--gray-mid)' }}>{s.priceNote}</span>}
              <a href={waLink(`Hi, I'd like to book: ${s.name}`)} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--white)' }}>Book →</a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
