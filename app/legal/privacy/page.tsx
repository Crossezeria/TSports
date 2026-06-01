import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/data/site'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How TSports Dubai collects, uses and protects your personal information.',
  path: '/legal/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]} />
      <Section>
        <div className="container prose" style={{ maxWidth: 760 }}>
          <p>This Privacy Policy explains how {SITE.legalName} (&quot;we&quot;, &quot;us&quot;) collects, uses and safeguards your information when you visit our website or contact us.</p>
          <h2 className="heading heading--md">Information We Collect</h2>
          <p>We collect information you provide directly — such as your name, phone number and message — when you submit a quote request or contact us via WhatsApp, email or phone. We do not sell or rent your personal information to third parties.</p>
          <h2 className="heading heading--md">How We Use Information</h2>
          <p>We use your information solely to respond to enquiries, provide quotes, arrange delivery and installation, and improve our service. Quote requests submitted through the website open a pre-filled WhatsApp message; no data is stored on our servers from that form.</p>
          <h2 className="heading heading--md">Cookies & Analytics</h2>
          <p>We may use basic analytics to understand how visitors use our site. You can disable cookies in your browser settings at any time.</p>
          <h2 className="heading heading--md">Contact</h2>
          <p>For any privacy questions, contact us at {SITE.email} or {SITE.phoneDisplay}.</p>
          <p style={{ fontSize: 13, color: 'var(--gray-mid)' }}>Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
        </div>
      </Section>
    </>
  )
}
