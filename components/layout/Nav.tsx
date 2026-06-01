'use client'
import { useState, useEffect } from 'react'
import { CATEGORIES } from '@/lib/data/categories'
import { SERVICES } from '@/lib/data/services'
import { waLink } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

const MENU = [
  {
    label: 'Shop', href: '/shop',
    items: CATEGORIES.map(c => ({ label: c.name, href: `/shop/${c.slug}`, sub: c.tagline })),
  },
  {
    label: 'Services', href: '/services',
    items: SERVICES.map(s => ({ label: s.name, href: `/services#${s.slug}`, sub: s.priceLabel })),
  },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  return (
    <>
      <style>{`
        .nav{position:fixed;top:0;left:0;right:0;z-index:1000;border-bottom:1px solid transparent;transition:background .4s,border-color .4s}
        .nav.scrolled{background:rgba(8,8,8,.96);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);border-bottom-color:rgba(255,255,255,.08)}
        .nav__inner{display:flex;align-items:center;justify-content:space-between;height:72px;max-width:var(--max-w);margin:0 auto;padding:0 var(--px)}
        .nav__logo{display:flex;align-items:center;gap:10px}
        .nav__mark{width:38px;height:38px;background:var(--red);display:flex;align-items:center;justify-content:center;font-family:var(--font-numeric);font-size:18px;letter-spacing:.05em;color:var(--white);clip-path:polygon(10% 0,100% 0,90% 100%,0 100%);transition:clip-path .4s}
        .nav__logo:hover .nav__mark{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
        .nav__word{font-family:var(--font-numeric);font-size:22px;letter-spacing:.15em;color:var(--white)}
        .nav__links{display:flex;align-items:center}
        .nav__li{position:relative}
        .nav__a{display:flex;align-items:center;padding:0 16px;height:72px;font-size:12.5px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.7);transition:color .3s}
        .nav__a:hover{color:var(--white)}
        .nav__a::after{content:'';position:absolute;bottom:0;left:16px;right:16px;height:2px;background:var(--red);transform:scaleX(0);transition:transform .3s}
        .nav__li:hover .nav__a::after{transform:scaleX(1)}
        .nav__drop{position:absolute;top:100%;left:0;background:rgba(12,12,12,.98);backdrop-filter:var(--glass-blur);-webkit-backdrop-filter:var(--glass-blur);border:1px solid rgba(255,255,255,.09);min-width:280px;padding:10px;opacity:0;pointer-events:none;transform:translateY(12px);transition:opacity .3s,transform .3s}
        .nav__li:hover .nav__drop{opacity:1;pointer-events:all;transform:none}
        .nav__drop-item{display:flex;flex-direction:column;padding:11px 14px;border:1px solid transparent;transition:background .25s,border-color .25s}
        .nav__drop-item:hover{background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.08)}
        .nav__drop-label{font-size:13px;font-weight:500;color:var(--white)}
        .nav__drop-sub{font-size:11px;color:var(--gray-light);margin-top:2px}
        .nav__actions{display:flex;align-items:center;gap:12px}
        .nav__wa{display:flex;align-items:center;gap:8px;padding:0 18px;height:44px;background:var(--wa);color:#fff;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;transition:.3s;box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
        .nav__wa:hover{background:var(--wa-dark);transform:translateY(-1px)}
        .burger{display:none;flex-direction:column;gap:5px;padding:10px;min-height:44px;min-width:44px;align-items:center;justify-content:center}
        .burger span{display:block;height:1.5px;width:24px;background:var(--white);transition:.35s}
        .burger.open span:nth-child(1){transform:rotate(45deg) translate(4.5px,4.5px)}
        .burger.open span:nth-child(2){opacity:0}
        .burger.open span:nth-child(3){transform:rotate(-45deg) translate(4.5px,-4.5px)}
        .mnav{position:fixed;top:72px;left:0;right:0;bottom:0;background:var(--black);z-index:999;padding:40px var(--px);overflow-y:auto;transform:translateX(100%);transition:transform .6s var(--ease);visibility:hidden}
        .mnav.open{transform:none;visibility:visible}
        .mnav__a{display:block;padding:18px 0;font-size:clamp(1.6rem,5vw,2.2rem);font-family:var(--font-display);font-weight:300;color:var(--white);border-bottom:1px solid rgba(255,255,255,.07);transition:color .3s}
        .mnav__a:hover{color:var(--red)}
        @media(max-width:1024px){.nav__links{display:none}.burger{display:flex}}
      `}</style>

      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="/" className="nav__logo" aria-label="TSports home">
            <span className="nav__mark">TS</span>
            <span className="nav__word">TSPORTS</span>
          </a>

          <ul className="nav__links">
            {MENU.map(m => (
              <li key={m.label} className="nav__li">
                <a href={m.href} className="nav__a">{m.label}</a>
                {m.items && (
                  <div className="nav__drop">
                    {m.items.map(it => (
                      <a key={it.href} href={it.href} className="nav__drop-item">
                        <span className="nav__drop-label">{it.label}</span>
                        <span className="nav__drop-sub">{it.sub}</span>
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <a href={waLink("Hi, I'd like a quote")} className="nav__wa" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={15} /> WhatsApp
            </a>
            <button className={`burger${open ? ' open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mnav${open ? ' open' : ''}`} aria-hidden={!open}>
        {MENU.map(m => (
          <a key={m.label} href={m.href} className="mnav__a" onClick={() => setOpen(false)}>{m.label}</a>
        ))}
        <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <a href={waLink("Hi, I'd like a quote")} className="btn btn--wa btn--block" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          <a href="tel:+971559184887" className="btn btn--outline btn--block">Call +971 55 918 4887</a>
        </div>
      </div>
    </>
  )
}
