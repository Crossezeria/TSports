import { waLink } from '@/lib/utils'

export default function CTABlock({
  title = <>Ready to Build Your <em>Game Room?</em></>,
  text = 'Visit our Dragon Mart showroom or get a free quote on WhatsApp today.',
}: { title?: React.ReactNode; text?: string }) {
  return (
    <section className="cta-block">
      <div className="container reveal">
        <h2 className="heading heading--lg">{title}</h2>
        <p className="subtitle" style={{ margin: '0 auto', color: 'rgba(255,255,255,.6)' }}>{text}</p>
        <div className="cta-block__actions">
          <a href={waLink("Hi, I'd like a quote")} className="btn btn--primary btn--arrow" target="_blank" rel="noopener noreferrer">Get a Free Quote</a>
          <a href="/contact" className="btn btn--outline btn--arrow">Visit Showroom</a>
        </div>
      </div>
    </section>
  )
}
