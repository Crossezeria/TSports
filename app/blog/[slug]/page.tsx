import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { ARTICLES, getArticle } from '@/lib/data/articles'
import { SITE } from '@/lib/data/site'
import { formatDate } from '@/lib/utils'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import CTABlock from '@/components/sections/CTABlock'

export function generateStaticParams() {
  return ARTICLES.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return buildMetadata({ title: 'Article Not Found', description: '' })
  return buildMetadata({ title: a.title, description: a.excerpt, path: `/blog/${a.slug}`, image: a.image })
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: a.title, image: a.image, datePublished: a.date,
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: SITE.name },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={a.category} title={a.title}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: a.title.slice(0, 28) + '…' }]}
        image={a.image} />
      <Section>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--gray-mid)', marginBottom: 32, paddingBottom: 24, borderBottom: '1px solid rgba(255,255,255,.08)' }}>
            <span>{a.author}</span><span>·</span><span>{formatDate(a.date)}</span><span>·</span><span>{a.readMins} min read</span>
          </div>
          <article className="prose reveal">
            {a.body.map((para, i) => <p key={i}>{para}</p>)}
          </article>
          <div style={{ marginTop: 40, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {a.tags.map(t => <span key={t} style={{ padding: '6px 13px', border: '1px solid rgba(255,255,255,.1)', fontSize: 11.5, color: 'var(--gray-light)' }}>#{t}</span>)}
          </div>
        </div>
      </Section>
      <CTABlock />
    </>
  )
}
