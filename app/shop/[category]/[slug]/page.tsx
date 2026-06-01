import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { getProduct, allProductSlugs, relatedProducts } from '@/lib/data/products'
import { getCategory } from '@/lib/data/categories'
import { SITE } from '@/lib/data/site'
import { waLink } from '@/lib/utils'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductGrid from '@/components/sections/ProductGrid'
import CTABlock from '@/components/sections/CTABlock'
import Icon from '@/components/ui/Icon'

export function generateStaticParams() {
  return allProductSlugs()
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return buildMetadata({ title: 'Product Not Found', description: '' })
  return buildMetadata({
    title: `${p.name} — ${p.categoryLabel}`,
    description: p.description,
    path: `/shop/${p.category}/${p.slug}`,
    image: p.image,
  })
}

export default async function ProductPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()
  const cat = getCategory(p.category)
  const related = relatedProducts(p, 3)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: p.image,
    brand: { '@type': 'Brand', name: 'TSports' },
    offers: { '@type': 'Offer', price: p.price, priceCurrency: 'AED', availability: p.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: `${SITE.url}/shop/${p.category}/${p.slug}` },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: cat?.shortName || '', href: `/shop/${p.category}` }, { label: p.name }]}
        eyebrow={p.categoryLabel} title={p.name} />

      <Section>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,6vw,72px)', alignItems: 'start' }} className="pd-wrap">
            <style>{`@media(max-width:860px){.pd-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left" style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', border: '1px solid rgba(255,255,255,.08)', background: 'var(--black-3)' }}>
              <img src={p.image} alt={p.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {p.badge && <span className={`badge badge--${p.badgeStyle || 'red'}`}>{p.badge}</span>}
            </div>

            <div className="reveal-right">
              <div style={{ fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: 12 }}>{p.categoryLabel}</div>
              <h2 className="heading heading--md">{p.name}</h2>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, margin: '4px 0 20px' }}>
                <span style={{ fontFamily: 'var(--font-numeric)', fontSize: '2.4rem', color: 'var(--white)' }}>{p.priceLabel}</span>
                {p.salePrice && <span style={{ fontSize: 16, color: 'var(--gray-mid)', textDecoration: 'line-through' }}>AED {p.salePrice.toLocaleString()}</span>}
              </div>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,.72)', lineHeight: 1.8, marginBottom: 24 }}>{p.description}</p>

              <ul style={{ marginBottom: 28 }}>
                {p.features.map(f => (
                  <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 0', fontSize: 14, color: 'rgba(255,255,255,.8)' }}>
                    <span style={{ color: 'var(--red)', flexShrink: 0, marginTop: 2 }}><Icon name="shield" size={16} /></span>{f}
                  </li>
                ))}
              </ul>

              {p.dimensions && <div style={{ fontSize: 12.5, color: 'var(--gray-light)', marginBottom: 24 }}>Dimensions: <span style={{ color: 'var(--white)' }}>{p.dimensions}</span></div>}

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={waLink(`Hi, I'm interested in the ${p.name} (${p.priceLabel}). Please share details.`)} className="btn btn--wa" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> Enquire on WhatsApp</a>
                <a href={`tel:${SITE.phone}`} className="btn btn--outline"><Icon name="phone" size={15} /> Call to Order</a>
              </div>

              <div style={{ marginTop: 24, padding: '16px 18px', background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.07)', fontSize: 12.5, color: 'var(--gray-light)', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ color: 'var(--red)' }}><Icon name="truck" size={18} /></span>
                Free delivery in Dubai · Professional installation available UAE-wide · 1-year warranty
              </div>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section variant="alt">
          <div className="container">
            <SectionHeader eyebrow="You May Also Like" title={<>Related <em>Products</em></>} />
            <ProductGrid products={related} />
          </div>
        </Section>
      )}

      <CTABlock />
    </>
  )
}
