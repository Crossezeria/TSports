import { CATEGORIES } from '@/lib/data/categories'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'

export default function CategoryGrid() {
  const feat = CATEGORIES.slice(0, 4)
  return (
    <Section id="categories">
      <div className="container">
        <SectionHeader eyebrow="Browse by Category" title={<>Find Your<br /><em>Perfect Table</em></>}
          action={<a href="/shop" className="btn btn--outline btn--arrow">View All Products</a>} />
        <style>{`
          .catg{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:380px 280px;gap:14px}
          @media(max-width:900px){.catg{grid-template-columns:1fr 1fr;grid-template-rows:auto}}
          @media(max-width:600px){.catg{grid-template-columns:1fr}}
          .catc{position:relative;overflow:hidden;background:var(--black-3);border:1px solid rgba(255,255,255,.06)}
          .catc--lg{grid-row:span 2}
          @media(max-width:900px){.catc--lg{grid-column:span 2}}
          @media(max-width:600px){.catc--lg{grid-column:span 1}.catc{height:260px}}
          .catc__bg{position:absolute;inset:-6%;background-size:cover;background-position:center;filter:grayscale(30%) brightness(.52);transition:transform .85s,filter .6s}
          .catc:hover .catc__bg{transform:scale(1.06);filter:grayscale(10%) brightness(.65)}
          .catc__ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.88) 0,rgba(0,0,0,.18) 50%,transparent 100%)}
          .catc__bar{position:absolute;bottom:0;left:0;right:0;height:2.5px;background:var(--red);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease)}
          .catc:hover .catc__bar{transform:scaleX(1)}
          .catc__c{position:absolute;bottom:0;left:0;right:0;padding:clamp(22px,3vw,32px) clamp(20px,2.5vw,28px);z-index:2}
          .catc__bdg{display:inline-block;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--red);margin-bottom:8px}
          .catc__t{font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-weight:400;line-height:1.1;color:var(--white);margin-bottom:8px}
          .catc--lg .catc__t{font-size:clamp(2rem,3.5vw,2.8rem)}
          .catc__s{font-size:12px;color:rgba(255,255,255,.5);margin-bottom:18px}
          .catc__l{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--white);opacity:0;transform:translateY(10px);transition:.3s}
          .catc:hover .catc__l{opacity:1;transform:none}
        `}</style>
        <div className="catg">
          {feat.map((c, i) => (
            <a key={c.slug} href={`/shop/${c.slug}`} className={`catc reveal${i === 0 ? ' catc--lg' : ''}`}>
              <span className="catc__bg" style={{ backgroundImage: `url('${c.thumb}')` }} />
              <span className="catc__ov" /><span className="catc__bar" />
              <span className="catc__c">
                <span className="catc__bdg">{c.tagline}</span>
                <span className="catc__t" style={{ display: 'block' }}>{c.name}</span>
                <span className="catc__s" style={{ display: 'block' }}>{c.description.slice(0, 60)}…</span>
                <span className="catc__l">Shop Now →</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}
