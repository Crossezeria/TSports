import { waLink } from '@/lib/utils'

const POINTS = [
  { n: '01', t: 'Accessible Dragon Mart Location', d: 'Walk in and see 10+ tables in person before you buy. Open 7 days a week.' },
  { n: '02', t: 'Transparent Pricing, No Hidden Costs', d: 'Dubai delivery included. All fees stated upfront — no surprises.' },
  { n: '03', t: 'Full-Range Game Room Catalog', d: 'Billiards, foosball, table tennis, air hockey, trampolines — one destination.' },
  { n: '04', t: 'Commercial & Bulk Orders Welcome', d: 'Hotels, cafes, schools and offices get dedicated pricing.' },
]
const MINI = [
  { i: '💰', t: 'Unbeatable Value', d: 'Premium quality at Dragon Mart prices.' },
  { i: '🔧', t: 'Installation Experts', d: 'Every table installed by our team.' },
  { i: '📐', t: 'Perfect Leveling', d: 'Professional equipment.' },
  { i: '🌏', t: 'UAE-Wide Service', d: 'All 7 emirates served.' },
]

export default function WhyUs() {
  return (
    <section className="section section--green" id="why">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'center' }} className="why-wrap">
          <style>{`@media(max-width:900px){.why-wrap{grid-template-columns:1fr!important}}`}</style>
          <div className="reveal-left">
            <div style={{ fontFamily: 'var(--font-numeric)', fontSize: 'clamp(5rem,10vw,8rem)', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,.07)', lineHeight: 1, marginBottom: -14, letterSpacing: '.06em' }}>WHY</div>
            <div style={{ background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.07)', padding: 'clamp(24px,3vw,36px)', marginBottom: 14, position: 'relative' }}>
              <span style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: 'var(--red)' }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--white)', marginBottom: 10 }}>Dragon Mart — Dubai&apos;s Largest Sports Hub</div>
              <div style={{ fontSize: 13.5, color: 'var(--gray-light)', lineHeight: 1.72 }}>Located at ABG 05-12, Dragon Mart 1. Visit daily 10am–11pm.</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {MINI.map(m => (
                <div key={m.t} style={{ background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.06)', padding: 22 }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: 11 }}>{m.i}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--white)', marginBottom: 5 }}>{m.t}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-light)', lineHeight: 1.65 }}>{m.d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal-right">
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,.5)' }}>Why Choose TSports</span>
            <div className="divider" />
            <h2 className="heading heading--lg" style={{ color: 'var(--white)' }}>Dubai&apos;s <em>Game Room</em><br />Specialists</h2>
            <p className="subtitle" style={{ color: 'rgba(255,255,255,.55)', marginBottom: 36 }}>We&apos;re the UAE&apos;s dedicated game room installation specialists — not just a shop.</p>
            {POINTS.map(p => (
              <div key={p.n} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', marginBottom: 22 }}>
                <div style={{ fontFamily: 'var(--font-numeric)', fontSize: '1.05rem', color: 'var(--red)', flexShrink: 0, width: 26, paddingTop: 2 }}>{p.n}</div>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--white)', marginBottom: 4 }}>{p.t}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', lineHeight: 1.65 }}>{p.d}</div>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
              <a href={waLink("Hi, I'd like a quote")} className="btn btn--primary btn--arrow" target="_blank" rel="noopener noreferrer">Get a Free Quote</a>
              <a href="/contact" className="btn btn--outline" style={{ borderColor: 'rgba(255,255,255,.2)', color: 'rgba(255,255,255,.7)' }}>Find Our Showroom</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
