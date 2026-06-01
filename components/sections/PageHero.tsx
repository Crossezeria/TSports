import type { ReactNode } from 'react'

interface Crumb { label: string; href?: string }

export default function PageHero({
  eyebrow, title, subtitle, crumbs = [], image,
}: { eyebrow?: string; title: ReactNode; subtitle?: string; crumbs?: Crumb[]; image?: string }) {
  return (
    <header className="page-hero">
      {image && <div className="page-hero__bg"><img src={image} alt="" /></div>}
      <div className="container page-hero__inner">
        {crumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={i}>
                {c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
                {i < crumbs.length - 1 && <span style={{ color: 'var(--gray-mid)', margin: '0 2px' }}>/</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="heading heading--xl" style={{ maxWidth: 900 }}>{title}</h1>
        {subtitle && <p className="subtitle" style={{ marginTop: 20, maxWidth: 620 }}>{subtitle}</p>}
      </div>
    </header>
  )
}
