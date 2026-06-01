import { buildMetadata } from '@/lib/seo'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import ServicesList from '@/components/sections/ServicesList'
import Process from '@/components/sections/Process'
import CTABlock from '@/components/sections/CTABlock'

export const metadata = buildMetadata({
  title: 'Services — Installation, Relocation & Cloth Replacement',
  description: 'Professional pool table installation, UAE-wide relocation, cloth replacement, levelling and repair. Certified technicians, transparent pricing.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Professional Services" title={<>Expert Table <em>Services</em> Across UAE</>}
        subtitle="From first installation to relocation, re-clothing and repair — our certified team keeps your table playing like new."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        image="https://static.wixstatic.com/media/11062b_74483067982a4be7893d2af70f4dab75~mv2.jpeg/v1/fill/w_1600,h_900,al_c,q_80/file.jpeg" />
      <Section>
        <div className="container" style={{ maxWidth: 820 }}>
          <ServicesList />
        </div>
      </Section>
      <Process />
      <CTABlock title={<>Book Your <em>Service</em> Today</>} text="Same-day installation available in Dubai for urgent requests. Extra charges apply." />
    </>
  )
}
