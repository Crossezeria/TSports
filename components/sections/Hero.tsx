'use client'
import { useEffect, useRef, useState } from 'react'
import { waLink } from '@/lib/utils'
import dynamic from 'next/dynamic'

const CountriesModal = dynamic(() => import('@/components/product/CountriesModal'), { ssr: false })

function Counter({ target }: { target: number }) {
  const [v, setV] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      const s = performance.now(), dur = 2200
      const tick = (n: number) => {
        const p = Math.min((n - s) / dur, 1)
        setV(Math.floor((1 - Math.pow(1 - p, 3)) * target))
        if (p < 1) requestAnimationFrame(tick); else setV(target)
      }
      requestAnimationFrame(tick); io.disconnect()
    }, { threshold: .6 })
    io.observe(el); return () => io.disconnect()
  }, [target])
  return <span ref={ref}>{v.toLocaleString()}</span>
}

export default function Hero() {
  const [count, setCount] = useState(10247)
  const [modal, setModal] = useState(false)

  useEffect(() => {
    const KEY = 'ts_counter'
    let d: { n: number; next: number } | null = null
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null') } catch {}
    if (!d) d = { n: Math.floor(10000 + Math.random() * 1000), next: Date.now() + 6048e5 }
    if (Date.now() >= d.next) { d.n += Math.floor(1 + Math.random() * 10); d.next = Date.now() + 6048e5 + (Math.random() - .5) * 72e6 }
    try { localStorage.setItem(KEY, JSON.stringify(d)) } catch {}
    setCount(d.n)
  }, [])

  return (
    <>
      <style>{`
        .hero{position:relative;height:100svh;min-height:680px;display:flex;align-items:center;overflow:hidden;background:var(--black)}
        .hero__bg{position:absolute;inset:0;z-index:0}
        .hero__bg img{width:100%;height:100%;object-fit:cover;object-position:65% center;opacity:.2;filter:grayscale(35%) contrast(1.05);animation:slowzoom 14s ease-in-out infinite alternate}
        .hero__bg::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,var(--black) 0,var(--black) 36%,transparent 58%,transparent 78%,var(--black) 100%),linear-gradient(to bottom,var(--black) 0,rgba(8,8,8,.4) 12%,transparent 30%,transparent 85%,var(--black) 100%);z-index:1}
        .hero__line{position:absolute;left:0;top:50%;transform:translateY(-50%);width:4px;height:120px;background:linear-gradient(to bottom,transparent,var(--red),transparent);z-index:1}
        .hero__content{position:relative;z-index:2;max-width:var(--max-w);margin:0 auto;padding:0 var(--px);width:100%}
        .hero__eyebrow{display:flex;align-items:center;gap:16px;margin-bottom:28px;opacity:0;animation:fadeUp .8s .4s var(--ease) forwards}
        .hero__eyebrow span:first-child{width:48px;height:1px;background:var(--red)}
        .hero__eyebrow span:last-child{font-size:11.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--red)}
        .hero__badge{display:inline-flex;align-items:center;gap:9px;padding:8px 15px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);font-size:11.5px;color:rgba(255,255,255,.55);letter-spacing:.07em;text-transform:uppercase;margin-bottom:22px;opacity:0;animation:fadeUp .8s .55s var(--ease) forwards}
        .hero__dot{width:6px;height:6px;border-radius:50%;background:var(--wa);animation:dotpulse 2.2s ease-in-out infinite}
        .hero__title{font-family:var(--font-display);font-size:clamp(3.4rem,8vw,7.5rem);font-weight:300;line-height:.94;letter-spacing:-.03em;color:var(--white);margin-bottom:32px;max-width:760px;opacity:0;animation:fadeUp .95s .7s var(--ease) forwards}
        .hero__title em{font-style:italic;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.38)}
        .hero__title .red{color:var(--red);-webkit-text-stroke:0}
        .hero__desc{font-size:1.05rem;color:rgba(255,255,255,.58);max-width:490px;line-height:1.8;margin-bottom:44px;opacity:0;animation:fadeUp .9s .88s var(--ease) forwards}
        .hero__ctas{display:flex;gap:14px;flex-wrap:wrap;opacity:0;animation:fadeUp .9s 1.05s var(--ease) forwards}
        .hero__stats{position:absolute;bottom:44px;right:var(--px);display:flex;gap:40px;opacity:0;animation:fadeUp .9s 1.3s var(--ease) forwards}
        .hero__num{font-family:var(--font-numeric);font-size:2.4rem;letter-spacing:.04em;color:var(--white);line-height:1}
        .hero__lbl{font-size:10.5px;color:var(--gray-light);letter-spacing:.12em;text-transform:uppercase;margin-top:5px}
        .hero__clk{cursor:pointer;text-align:right;transition:opacity .2s}
        .hero__clk:hover{opacity:.7}
        .hero__scroll{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);opacity:0;animation:fadeIn 1s 1.8s var(--ease) forwards}
        .hero__scroll i{display:block;width:1px;height:60px;background:linear-gradient(to bottom,var(--red) 0,transparent 100%);animation:scrollpulse 1.8s ease-in-out infinite}
        .wt{position:relative;display:inline-block;cursor:help}
        .wt__tip{position:absolute;bottom:calc(100% + 10px);right:0;width:270px;background:#111;border:1px solid rgba(255,255,255,.1);padding:14px 16px;font-size:12px;color:rgba(255,255,255,.75);line-height:1.6;z-index:200;opacity:0;visibility:hidden;transition:.2s;text-align:left}
        .wt:hover .wt__tip{opacity:1;visibility:visible}
        .wt__tip b{color:var(--white);display:block;margin-bottom:6px}
        .wt__tip p{margin-bottom:4px}
        @media(max-width:680px){.hero__stats,.hero__scroll{display:none}}
      `}</style>

      <section className="hero">
        <div className="hero__bg">
          <img src="https://static.wixstatic.com/media/9cffe3fa14064bbcad956b1a55edcc6d.jpg/v1/fill/w_1920,h_1200,al_c,q_80/9cffe3fa14064bbcad956b1a55edcc6d.jpg" alt="TSports premium billiard room Dubai" fetchPriority="high" />
        </div>
        <span className="hero__line" aria-hidden="true" />
        <div className="hero__content">
          <div className="hero__eyebrow"><span /><span>Dubai&apos;s Game Room Specialists</span></div>
          <div className="hero__badge"><span className="hero__dot" />Dragon Mart 1 · Dubai — Open 10am–11pm</div>
          <h1 className="hero__title">Elevate<br />Your <span className="red">Game</span><br /><em>Room.</em></h1>
          <p className="hero__desc">Premium billiard tables, foosball, table tennis and game equipment — with expert professional installation across UAE. Trusted by villas, hotels and commercial venues.</p>
          <div className="hero__ctas">
            <a href={waLink("Hi, I'd like a quote")} className="btn btn--primary btn--arrow" target="_blank" rel="noopener noreferrer">Get a Free Quote</a>
            <a href="/shop" className="btn btn--outline btn--arrow">Browse Tables</a>
          </div>
        </div>

        <div className="hero__stats">
          <div>
            <div className="hero__num"><Counter target={count} /><span style={{ color: 'var(--red)' }}>+</span></div>
            <div className="hero__lbl">Tables Installed</div>
          </div>
          <div className="hero__clk" onClick={() => setModal(true)} role="button" tabIndex={0} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setModal(true)} title="See coverage">
            <div className="hero__num">7<span style={{ color: 'var(--red)' }}> Emirates</span></div>
            <div className="hero__num" style={{ fontSize: '1.1rem', marginTop: 2 }}>60<span style={{ color: 'var(--red)' }}> Countries</span></div>
            <div className="hero__lbl" style={{ color: 'var(--red)' }}>Click to explore ↗</div>
          </div>
          <div>
            <div className="wt">
              <div className="hero__num">1<span style={{ color: 'var(--red)' }}>yr</span></div>
              <div className="hero__lbl" style={{ borderBottom: '1px dashed rgba(208,24,32,.45)', display: 'inline-block', color: 'var(--red)' }}>Warranty ⓘ</div>
              <div className="wt__tip" role="tooltip">
                <b>Manufacturer Warranty</b>
                <p>• Valid as long as the table is not moved, lifted or tampered with</p>
                <p>• Covers structural & manufacturer defects</p>
                <p style={{ color: 'rgba(255,255,255,.45)' }}>• Not covered: cloth, rubber, tips, chalk</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true"><i /></div>
      </section>

      {modal && <CountriesModal open={modal} onClose={() => setModal(false)} />}
    </>
  )
}
