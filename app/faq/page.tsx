import { buildMetadata } from '@/lib/seo'
import { FAQS } from '@/lib/data/faqs'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import FAQAccordion from '@/components/sections/FAQAccordion'
import CTABlock from '@/components/sections/CTABlock'

export const metadata = buildMetadata({
  title: 'FAQ — Pool Tables, Installation & Services',
  description: 'Answers to common questions about buying pool tables, installation, slate vs MDF, relocation and warranty in Dubai and the UAE.',
  path: '/faq',
})

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero eyebrow="Help Centre" title={<>Frequently Asked <em>Questions</em></>}
        subtitle="Everything you need to know about buying, installing and maintaining your table."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />
      <Section>
        <div className="container" style={{ maxWidth: 820 }}>
          <FAQAccordion items={FAQS} />
        </div>
      </Section>
      <CTABlock title={<>Still Have <em>Questions?</em></>} text="Message us on WhatsApp — we reply fast during business hours." />
    </>
  )
}
