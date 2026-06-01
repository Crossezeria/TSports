import { buildMetadata } from '@/lib/seo'
import { CATEGORIES } from '@/lib/data/categories'
import { PRODUCTS, featuredProducts } from '@/lib/data/products'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductGrid from '@/components/sections/ProductGrid'
import CTABlock from '@/components/sections/CTABlock'

export const metadata = buildMetadata({
  title: 'Shop — Pool, Foosball, Table Tennis & Game Tables',
  description: 'Browse the full TSports range: billiard and pool tables, foosball, table tennis, air hockey, trampolines and accessories. Delivery & installation across UAE.',
  path: '/shop',
})

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="Shop All" title={<>The Full <em>Collection</em></>}
        subtitle="Every category, every table — with free Dubai delivery and professional installation across the UAE."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]}
        image="https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_80/file.jpg" />

      <Section>
        <div className="container">
          <SectionHeader eyebrow="Categories" title={<>Browse by <em>Category</em></>} />
          <style>{`
            .shopcats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
            @media(max-width:900px){.shopcats{grid-template-columns:repeat(2,1fr)}}
            @media(max-width:560px){.shopcats{grid-template-columns:1fr}}
            .shopcat{position:relative;aspect-ratio:4/3;overflow:hidden;border:1px solid rgba(255,255,255,.07);background:var(--black-3)}
            .shopcat img{width:100%;height:100%;object-fit:cover;filter:grayscale(25%) brightness(.5);transition:transform .8s,filter .5s}
            .shopcat:hover img{transform:scale(1.06);filter:grayscale(0) brightness(.62)}
            .shopcat__ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.9),transparent 60%);display:flex;flex-direction:column;justify-content:flex-end;padding:24px}
            .shopcat__t{font-family:var(--font-display);font-size:1.5rem;color:var(--white);margin-bottom:4px}
            .shopcat__c{font-size:11px;color:var(--gray-light)}
          `}</style>
          <div className="shopcats">
            {CATEGORIES.map(c => {
              const count = PRODUCTS.filter(p => p.category === c.slug).length
              return (
                <a key={c.slug} href={`/shop/${c.slug}`} className="shopcat reveal">
                  <img src={c.thumb} alt={c.name} loading="lazy" />
                  <div className="shopcat__ov">
                    <div className="shopcat__t">{c.name}</div>
                    <div className="shopcat__c">{count} {count === 1 ? 'product' : 'products'} · {c.tagline}</div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </Section>

      <Section variant="alt">
        <div className="container">
          <SectionHeader eyebrow="Popular Right Now" title={<>Featured <em>Tables</em></>} />
          <ProductGrid products={featuredProducts(6)} />
        </div>
      </Section>

      <CTABlock />
    </>
  )
}
