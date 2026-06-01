import { featuredProducts } from '@/lib/data/products'
import { FAQS } from '@/lib/data/faqs'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import CategoryGrid from '@/components/sections/CategoryGrid'
import ProductGrid from '@/components/sections/ProductGrid'
import ServicesList from '@/components/sections/ServicesList'
import WhyUs from '@/components/sections/WhyUs'
import Process from '@/components/sections/Process'
import Reviews from '@/components/sections/Reviews'
import NewsCarousel from '@/components/sections/NewsCarousel'
import FAQAccordion from '@/components/sections/FAQAccordion'
import ContactForm from '@/components/sections/ContactForm'
import CTABlock from '@/components/sections/CTABlock'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid />

      <Section id="products">
        <div className="container">
          <SectionHeader eyebrow="Featured Products" title={<>Our Most Popular<br /><em>Tables</em></>}
            action={<a href="/shop" className="btn btn--outline btn--arrow">View All</a>} />
          <ProductGrid products={featuredProducts(6)} />
        </div>
      </Section>

      <Section variant="alt" id="services">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'start' }} className="svc-wrap">
            <style>{`@media(max-width:900px){.svc-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left">
              <span className="eyebrow">Professional Services</span>
              <div className="divider" />
              <h2 className="heading heading--lg">Expert<br /><em>Installation</em><br />Across UAE</h2>
              <p className="subtitle">Our certified technicians handle delivery, precision levelling, cloth replacement and UAE-wide relocation.</p>
              <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href="/services" className="btn btn--primary btn--arrow">All Services</a>
                <a href="/contact" className="btn btn--outline">Book a Service</a>
              </div>
            </div>
            <ServicesList />
          </div>
        </div>
      </Section>

      <WhyUs />
      <Process />
      <Reviews />
      <NewsCarousel />

      <Section id="faq">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'start' }} className="faq-wrap">
            <style>{`@media(max-width:860px){.faq-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left">
              <span className="eyebrow">Common Questions</span>
              <div className="divider" />
              <h2 className="heading heading--lg">Pool Table<br /><em>FAQ</em></h2>
              <p className="subtitle" style={{ marginBottom: 28 }}>Everything you need to know about buying and installing a table in the UAE.</p>
              <a href="/faq" className="btn btn--outline btn--arrow">View All FAQs</a>
            </div>
            <FAQAccordion items={FAQS} limit={6} />
          </div>
        </div>
      </Section>

      <Section variant="alt" id="contact">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'start' }} className="ct-wrap">
            <style>{`@media(max-width:860px){.ct-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left">
              <span className="eyebrow">Free Quote</span>
              <div className="divider" />
              <h2 className="heading heading--lg">Get a<br />Custom Quote</h2>
              <p className="subtitle">Tell us about your space. We respond within 2 hours during business hours.</p>
            </div>
            <div className="reveal" style={{ background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.08)', padding: 'clamp(28px,4vw,48px)' }}>
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      <CTABlock />
    </>
  )
}
