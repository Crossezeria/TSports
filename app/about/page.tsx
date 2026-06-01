import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/data/site'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import TrustBar from '@/components/sections/TrustBar'
import WhyUs from '@/components/sections/WhyUs'
import Process from '@/components/sections/Process'
import CTABlock from '@/components/sections/CTABlock'

export const metadata = buildMetadata({
  title: 'About Us — Dubai Game Room Specialists',
  description: 'TSports is Dubai\u2019s dedicated billiard and game room specialist at Dragon Mart. Learn about our showroom, installation team and UAE-wide service.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About TSports" title={<>Dubai&apos;s Game Room <em>Specialists</em></>}
        subtitle="More than a shop — we design, supply and install complete game rooms across the UAE from our Dragon Mart showroom."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        image="https://static.wixstatic.com/media/9cffe3fa14064bbcad956b1a55edcc6d.jpg/v1/fill/w_1600,h_900,al_c,q_80/file.jpg" />

      <Section>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'center' }} className="ab-wrap">
            <style>{`@media(max-width:860px){.ab-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left prose">
              <span className="eyebrow">Our Story</span>
              <div className="divider" />
              <h2 className="heading heading--md">Built on Precision &amp; Trust</h2>
              <p>TSports began with a simple belief: a great game starts with a perfectly built table. From our showroom at Dragon Mart 1, we have grown into one of the UAE&apos;s most trusted names in billiard and game room equipment.</p>
              <p>We supply premium pool, snooker, foosball, table tennis and air hockey tables — and we install every one of them ourselves. Our certified technicians have completed thousands of installations across all seven emirates.</p>
              <p>Whether you are furnishing a villa games room, a hotel lounge or a commercial venue, we bring the same precision, transparency and after-sales support to every project.</p>
            </div>
            <div className="reveal-right" style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', border: '1px solid rgba(255,255,255,.08)' }}>
              <img src="https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_800,h_1000,al_c,q_80/file.jpg" alt="TSports showroom Dragon Mart Dubai" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(.7)' }} />
            </div>
          </div>
        </div>
      </Section>

      <TrustBar />
      <WhyUs />
      <Process />
      <CTABlock title={<>Come See Us at <em>Dragon Mart</em></>} text={`${SITE.address.full} · Open ${SITE.hours.weekday}`} />
    </>
  )
}
