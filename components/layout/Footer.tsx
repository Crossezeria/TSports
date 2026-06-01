import { SITE } from '@/lib/data/site'
import { CATEGORIES } from '@/lib/data/categories'
import { SERVICES } from '@/lib/data/services'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <span style={{ width: 36, height: 36, background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-numeric)', fontSize: 16, color: 'var(--white)', clipPath: 'polygon(10% 0,100% 0,90% 100%,0 100%)' }}>TS</span>
              <span style={{ fontFamily: 'var(--font-numeric)', fontSize: 20, letterSpacing: '.15em', color: 'var(--white)' }}>TSPORTS</span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--gray-light)', lineHeight: 1.78, marginBottom: 24, maxWidth: 300 }}>
              Dubai&apos;s trusted specialists in billiard tables, game room equipment and professional installation. Dragon Mart showroom open 7 days.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[['IG', SITE.social.instagram], ['FB', SITE.social.facebook], ['WA', SITE.social.whatsapp], ['TK', SITE.social.tiktok]].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noopener noreferrer" style={{ width: 38, height: 38, border: '1px solid rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-light)', fontSize: 13, fontWeight: 700 }}>{l}</a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer__col-title">Shop</div>
            {CATEGORIES.map(c => <a key={c.slug} href={`/shop/${c.slug}`} className="footer__link">{c.shortName}</a>)}
          </div>

          <div>
            <div className="footer__col-title">Services</div>
            {SERVICES.map(s => <a key={s.slug} href={`/services#${s.slug}`} className="footer__link">{s.name}</a>)}
          </div>

          <div>
            <div className="footer__col-title">Company</div>
            <a href="/about" className="footer__link">About Us</a>
            <a href="/blog" className="footer__link">Blog & Guides</a>
            <a href="/faq" className="footer__link">FAQ</a>
            <a href="/contact" className="footer__link">Contact</a>
            <a href="/legal/privacy" className="footer__link">Privacy Policy</a>
            <a href="/legal/terms" className="footer__link">Terms</a>
            <div style={{ marginTop: 18, padding: '18px 20px', background: 'var(--black-3)', border: '1px solid rgba(255,255,255,.07)' }}>
              <div style={{ fontSize: 10, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--gray-light)', marginBottom: 5 }}>Showroom</div>
              <div style={{ fontSize: 13, color: 'var(--white)', lineHeight: 1.65, marginBottom: 5 }}>{SITE.address.line1}<br />{SITE.address.city}, {SITE.address.country}</div>
              <a href={`tel:${SITE.phone}`} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--red)' }}>{SITE.phoneDisplay}</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div style={{ fontSize: 12.5, color: 'var(--gray-mid)' }}>
            © {new Date().getFullYear()} <span style={{ color: 'var(--red)' }}>TSports</span>. All rights reserved. <span style={{ color: 'var(--red)' }}>1-Year Warranty on All Tables</span>
          </div>
          <div style={{ display: 'flex', gap: 22 }}>
            <a href="/legal/privacy" style={{ fontSize: 12.5, color: 'var(--gray-mid)' }}>Privacy</a>
            <a href="/legal/terms" style={{ fontSize: 12.5, color: 'var(--gray-mid)' }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
