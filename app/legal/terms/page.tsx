import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/data/site'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'

export const metadata = buildMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and conditions for purchases, services and warranty from TSports Dubai.',
  path: '/legal/terms',
})

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]} />
      <Section>
        <div className="container prose" style={{ maxWidth: 760 }}>
          <p>These terms govern the purchase of products and services from {SITE.legalName}.</p>
          <h2 className="heading heading--md">Pricing & Quotes</h2>
          <p>All prices are in UAE Dirhams (AED). Quotes are valid for 14 days unless stated otherwise. Free delivery applies within Dubai; delivery to other emirates may incur a charge stated upfront.</p>
          <h2 className="heading heading--md">Installation & Services</h2>
          <p>Installation, relocation, cloth replacement and levelling are quoted based on table model and location. Same-day installation in Dubai is subject to availability and additional charges.</p>
          <h2 className="heading heading--md">Warranty</h2>
          <p>All tables carry a 1-year manufacturer warranty covering structural and manufacturing defects. The warranty is valid only while the table remains in its installed position and has not been moved, lifted or tampered with by any third party. Consumable parts — including cloth, rubber cushions, tips and chalk — are not covered.</p>
          <h2 className="heading heading--md">Returns</h2>
          <p>Due to the bespoke nature of installed tables, returns are assessed case by case. Please contact us promptly if you experience any issue.</p>
          <h2 className="heading heading--md">Contact</h2>
          <p>Questions about these terms? Reach us at {SITE.email} or {SITE.phoneDisplay}.</p>
          <p style={{ fontSize: 13, color: 'var(--gray-mid)' }}>Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
        </div>
      </Section>
    </>
  )
}
