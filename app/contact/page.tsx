import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/data/site'
import PageHero from '@/components/sections/PageHero'
import Section from '@/components/ui/Section'
import ContactForm from '@/components/sections/ContactForm'
import Icon, { type IconName } from '@/components/ui/Icon'

export const metadata = buildMetadata({
  title: 'Contact Us — Dragon Mart Showroom Dubai',
  description: 'Visit TSports at Dragon Mart 1, Dubai or message us on WhatsApp. Open 7 days. Free quotes within 2 hours during business hours.',
  path: '/contact',
})

const INFO: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: 'pin', label: 'Showroom', value: SITE.address.full },
  { icon: 'phone', label: 'Phone / WhatsApp', value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
  { icon: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'clock', label: 'Opening Hours', value: `${SITE.hours.weekday} · ${SITE.hours.weekend}` },
]

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get In Touch" title={<>Let&apos;s Build Your <em>Game Room</em></>}
        subtitle="Visit our Dragon Mart showroom, call us, or send a quote request — we respond fast."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <Section>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(48px,8vw,100px)', alignItems: 'start' }} className="ct2-wrap">
            <style>{`@media(max-width:860px){.ct2-wrap{grid-template-columns:1fr!important}}`}</style>
            <div className="reveal-left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {INFO.map(i => (
                  <div key={i.label} style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
                    <span style={{ width: 38, height: 38, background: 'rgba(208,24,32,.15)', border: '1px solid rgba(208,24,32,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--red)' }}><Icon name={i.icon} size={18} /></span>
                    <div>
                      <div style={{ fontSize: 10.5, color: 'var(--gray-light)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 3 }}>{i.label}</div>
                      <div style={{ fontSize: 13.5, color: 'var(--white)', fontWeight: 500 }}>{i.href ? <a href={i.href}>{i.value}</a> : i.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal" style={{ background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.08)', padding: 'clamp(28px,4vw,48px)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--white)', marginBottom: 7 }}>Request a Quote</div>
              <div style={{ fontSize: 13.5, color: 'var(--gray-light)', marginBottom: 28 }}>We&apos;ll respond within 2 hours during business hours.</div>
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
