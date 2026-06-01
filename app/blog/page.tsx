import { buildMetadata } from '@/lib/seo'
import { ARTICLES } from '@/lib/data/articles'
import { formatDate } from '@/lib/utils'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import CTABlock from '@/components/sections/CTABlock'

export const metadata = buildMetadata({
  title: 'Blog & Buying Guides — Pool Tables UAE',
  description: 'Expert guides on choosing, buying and maintaining pool and game tables in Dubai and the UAE. Sizing, slate vs MDF, care tips and more.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Guides & Insights" title={<>The TSports <em>Blog</em></>}
        subtitle="Buying guides, maintenance tips and everything you need to make a confident choice."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
      <Section>
        <div className="container">
          <style>{`
            .blog-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
            @media(max-width:900px){.blog-grid{grid-template-columns:repeat(2,1fr)}}
            @media(max-width:600px){.blog-grid{grid-template-columns:1fr}}
            .bcard{background:linear-gradient(145deg,rgba(20,20,22,.95),rgba(14,14,16,.98));border:1px solid rgba(255,255,255,.07);overflow:hidden;transition:.35s;display:flex;flex-direction:column}
            .bcard:hover{border-color:rgba(255,255,255,.18);transform:translateY(-5px);box-shadow:var(--glass-inner),0 20px 60px rgba(0,0,0,.5)}
            .bcard__img{aspect-ratio:16/10;overflow:hidden;background:var(--black-3)}
            .bcard__img img{width:100%;height:100%;object-fit:cover;filter:brightness(.8);transition:transform .7s}
            .bcard:hover .bcard__img img{transform:scale(1.05)}
            .bcard__b{padding:22px;flex:1;display:flex;flex-direction:column}
            .bcard__cat{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--red);margin-bottom:9px}
            .bcard__t{font-family:var(--font-display);font-size:1.3rem;color:var(--white);line-height:1.25;margin-bottom:10px}
            .bcard__ex{font-size:13px;color:var(--gray-light);line-height:1.6;flex:1}
            .bcard__m{display:flex;gap:10px;font-size:11px;color:var(--gray-mid);margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.07)}
          `}</style>
          <div className="blog-grid">
            {ARTICLES.map(a => (
              <a key={a.slug} href={`/blog/${a.slug}`} className="bcard reveal">
                <div className="bcard__img"><img src={a.image} alt={a.title} loading="lazy" /></div>
                <div className="bcard__b">
                  <div className="bcard__cat">{a.category}</div>
                  <div className="bcard__t">{a.title}</div>
                  <div className="bcard__ex">{a.excerpt}</div>
                  <div className="bcard__m"><span>{formatDate(a.date)}</span><span>·</span><span>{a.readMins} min read</span></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Section>
      <CTABlock />
    </>
  )
}
