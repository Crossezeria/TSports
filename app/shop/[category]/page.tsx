import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { CATEGORIES, getCategory } from '@/lib/data/categories'
import { productsByCategory } from '@/lib/data/products'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import ProductGrid from '@/components/sections/ProductGrid'
import CTABlock from '@/components/sections/CTABlock'

export function generateStaticParams() {
  return CATEGORIES.map(c => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return buildMetadata({ title: 'Category Not Found', description: '' })
  return buildMetadata({
    title: `${cat.name} Dubai & UAE`,
    description: cat.description,
    path: `/shop/${cat.slug}`,
    image: cat.heroImage,
  })
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()
  const products = productsByCategory(cat.slug)

  return (
    <>
      <PageHero eyebrow={cat.tagline} title={cat.name}
        subtitle={cat.description}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: cat.shortName }]}
        image={cat.heroImage} />
      <Section>
        <div className="container">
          {products.length > 0 ? <ProductGrid products={products} />
            : <p className="subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>New stock arriving soon — message us on WhatsApp for current availability.</p>}
        </div>
      </Section>
      <CTABlock />
    </>
  )
}
