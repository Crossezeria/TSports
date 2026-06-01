'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import type { NewsItem } from '@/lib/types'

const FALLBACK: Record<string, NewsItem[]> = {
  world: [
    { type: 'video', vid: 'https://www.youtube-nocookie.com/embed?listType=playlist&list=UUiWLfSweyRNmLpgEHekhoAg', headline: 'ESPN World Sport — Latest Highlights', summary: 'Breaking sport news and match highlights from around the globe.', source: 'ESPN', hoursAgo: 0, lang: 'en', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'Paris 2028 Olympic Venues Confirmed On Schedule', summary: 'All 35 venues on track. Athlete qualification reaches critical phase across 8 sports.', source: 'Reuters Sport', hoursAgo: 3, lang: 'en', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'رياضيو الإمارات يحققون 12 ميدالية في البطولة الآسيوية', summary: 'أداء تاريخي للفريق الإماراتي في 8 رياضات مختلفة.', source: 'الاتحاد الرياضي الإماراتي', hoursAgo: 8, lang: 'ar', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&h=506&auto=format&fit=crop&q=80' },
  ],
  billiard: [
    { type: 'video', vid: 'https://www.youtube-nocookie.com/embed?listType=playlist&list=UUMbF0M1kkXWtWbFScALnOYg', headline: 'Matchroom Pool — World 9-Ball Coverage', summary: 'Live and on-demand coverage of the WPA World 9-Ball Championship.', source: 'Matchroom Pool', hoursAgo: 0, lang: 'en', image: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_900,h_506,al_c,q_80/file.jpg' },
    { headline: 'WPA World 9-Ball Championship: Quarter-Finals Set', summary: 'Eight players remain in Manila as the tournament reaches its climax.', source: 'Billiards Digest', hoursAgo: 5, lang: 'en', image: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_900,h_506,al_c,q_80/file.jpg' },
    { headline: 'بطولة الخليج للبلياردو: إماراتيون في الدور النهائي', summary: 'تأهل لاعبين إماراتيين إلى نصف نهائي بطولة الخليج المهنية.', source: 'سبورت 360', hoursAgo: 12, lang: 'ar', image: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_900,h_506,al_c,q_80/file.jpg' },
  ],
  football: [
    { type: 'video', vid: 'https://www.youtube-nocookie.com/embed?listType=playlist&list=UCFkMoJFNT_BkRLNwWScUYaA', headline: 'FIFA World Cup 2026 — Road to North America', summary: 'Coverage of the expanded 48-team tournament qualification.', source: 'FIFA TV', hoursAgo: 0, lang: 'en', image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'Champions League Final: Final Preparations Complete', summary: 'Stadium sold out; 3.8 billion viewers expected worldwide.', source: 'UEFA', hoursAgo: 4, lang: 'en', image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'دوري الخليج العربي يُعلن عن حزمة انتقالات قياسية', summary: 'صفقات انتقال بقيمة تتجاوز 400 مليون درهم.', source: 'سبورت 360', hoursAgo: 10, lang: 'ar', image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=900&h=506&auto=format&fit=crop&q=80' },
  ],
  basketball: [
    { type: 'video', vid: 'https://www.youtube-nocookie.com/embed?listType=playlist&list=UUcdiRkBfUGYhWNb4jkRNZ0w', headline: 'NBA Playoffs 2026 — Conference Finals', summary: 'Daily highlights from the NBA\u2019s most competitive bracket in a decade.', source: 'NBA', hoursAgo: 0, lang: 'en', image: 'https://images.unsplash.com/photo-1546519638405-a9aea6b83e79?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'NBA Finals Preview: Denver vs Boston', summary: 'Ball movement versus defensive intensity.', source: 'ESPN', hoursAgo: 5, lang: 'en', image: 'https://images.unsplash.com/photo-1546519638405-a9aea6b83e79?w=900&h=506&auto=format&fit=crop&q=80' },
    { headline: 'منتخب الإمارات للشباب يتأهل لكأس العالم لكرة السلة', summary: 'بطاقة التأهل التاريخية الأولى للمنتخب الإماراتي.', source: 'FIBA', hoursAgo: 19, lang: 'ar', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=900&h=506&auto=format&fit=crop&q=80' },
  ],
}
const CATS = [{ id: 'world', label: 'World Sport' }, { id: 'billiard', label: 'Billiard' }, { id: 'football', label: 'Football' }, { id: 'basketball', label: 'Basketball' }]

export default function NewsCarousel() {
  const [cat, setCat] = useState('world')
  const [data, setData] = useState(FALLBACK)
  const [idx, setIdx] = useState<Record<string, number>>({ world: 0, billiard: 0, football: 0, basketball: 0 })
  const [prog, setProg] = useState(0)
  const t1 = useRef<ReturnType<typeof setInterval> | null>(null)
  const t2 = useRef<ReturnType<typeof setInterval> | null>(null)
  const items = data[cat] || []
  const cur = idx[cat] || 0

  const goTo = useCallback((c: string, i: number) => {
    const its = data[c] || []; const n = ((i % its.length) + its.length) % its.length
    setIdx(p => ({ ...p, [c]: n })); setProg(0)
  }, [data])

  useEffect(() => {
    if (t1.current) clearInterval(t1.current); if (t2.current) clearInterval(t2.current); setProg(0)
    t2.current = setInterval(() => setProg(p => Math.min(p + 1, 100)), 100)
    t1.current = setInterval(() => setIdx(p => { const its = data[cat] || []; return { ...p, [cat]: (p[cat] + 1) % its.length } }), 10000)
    return () => { if (t1.current) clearInterval(t1.current); if (t2.current) clearInterval(t2.current) }
  }, [cat, data])

  useEffect(() => {
    fetch('/api/news').then(r => r.ok ? r.json() : null).then(d => {
      if (!d?.news) return
      const merged: Record<string, NewsItem[]> = {}
      CATS.forEach(c => { merged[c.id] = d.news[c.id]?.length ? [...d.news[c.id], ...FALLBACK[c.id]].slice(0, 12) : FALLBACK[c.id] })
      setData(merged)
    }).catch(() => {})
  }, [])

  const slide = items[cur]; if (!slide) return null

  return (
    <section className="section section--alt" id="news">
      <div className="container">
        <div className="section-head">
          <div className="reveal"><span className="eyebrow">Sport & Billiard News</span><h2 className="heading heading--lg" style={{ marginTop: 12 }}>What&apos;s Happening in<br /><em>Sport</em></h2></div>
        </div>
        <style>{`
          .nc{position:relative;overflow:hidden;background:var(--black-3);margin-bottom:12px}
          .nc__track{display:flex;transition:transform .6s cubic-bezier(.25,.46,.45,.94)}
          .nc__slide{flex-shrink:0;width:100%;position:relative}
          .nc__media{position:relative;width:100%;aspect-ratio:16/9;background:#000;overflow:hidden}
          .nc__media iframe{width:100%;height:100%;border:none}
          .nc__media img{width:100%;height:100%;object-fit:cover;filter:brightness(.55)}
          .nc__vlabel{position:absolute;top:14px;left:14px;background:var(--red);color:#fff;font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;padding:4px 10px;z-index:2}
          .nc__ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.95) 0,rgba(0,0,0,.3) 45%,transparent 75%)}
          .nc__body{position:absolute;bottom:0;left:0;right:0;padding:clamp(16px,3vw,28px)}
          .nc__lang{display:inline-flex;font-size:8.5px;letter-spacing:.2em;text-transform:uppercase;background:rgba(208,24,32,.25);color:var(--red);padding:2px 8px;margin-bottom:8px;border:1px solid rgba(208,24,32,.4)}
          .nc__src{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--red);margin-bottom:8px}
          .nc__hl{font-family:var(--font-display);font-size:clamp(1.1rem,2.5vw,1.7rem);color:var(--white);line-height:1.25;margin-bottom:7px}
          .nc__sm{font-size:clamp(.75rem,1.2vw,.875rem);color:rgba(255,255,255,.65);line-height:1.65}
          .nc__time{font-size:10px;color:rgba(255,255,255,.4);margin-top:7px}
          .nc__prog{position:absolute;bottom:0;left:0;height:2px;background:var(--red);z-index:4}
          .nc__ctrl{position:absolute;bottom:0;left:0;right:0;display:flex;align-items:center;gap:8px;padding:0 clamp(16px,3vw,28px) 14px;z-index:3;pointer-events:none}
          .nc__dots{display:flex;gap:5px;flex:1}
          .nc__dot{width:22px;height:3px;background:rgba(255,255,255,.25);pointer-events:all;transition:.2s}
          .nc__dot.on{background:var(--red);width:36px}
          .nc__arrows{display:flex;gap:6px;pointer-events:all}
          .nc__ar{width:34px;height:34px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)}
          .nc__ar:hover{background:var(--red);border-color:var(--red)}
          .nc__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
          @media(max-width:1024px){.nc__grid{grid-template-columns:repeat(3,1fr)}}
          @media(max-width:768px){.nc__grid{grid-template-columns:repeat(2,1fr)}}
          @media(max-width:480px){.nc__grid{grid-template-columns:1fr}}
          .nc__sm-card{background:var(--black-3);border:1px solid rgba(255,255,255,.06);overflow:hidden;transition:.22s}
          .nc__sm-card:hover{border-color:rgba(255,255,255,.2);transform:translateY(-2px)}
          .nc__sm-card.active{border-color:var(--red)}
          .nc__sm-img{height:90px;overflow:hidden;background:var(--black-2)}
          .nc__sm-img img{width:100%;height:100%;object-fit:cover;filter:brightness(.6)}
          .nc__sm-b{padding:10px 12px 12px}
          .nc__sm-src{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--red);margin-bottom:5px}
          .nc__sm-hl{font-size:.8125rem;color:var(--white);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        `}</style>
        <div className="tabs">
          {CATS.map(c => <button key={c.id} className={`tab${cat === c.id ? ' is-active' : ''}`} onClick={() => { setCat(c.id); goTo(c.id, 0) }}>{c.label}</button>)}
        </div>
        <div className="nc">
          <div className="nc__track" style={{ transform: `translateX(-${cur * 100}%)` }}>
            {items.map((it, i) => (
              <div key={i} className="nc__slide">
                {it.type === 'video'
                  ? <div className="nc__media"><iframe src={it.vid} allowFullScreen loading="lazy" title={it.headline} /><div className="nc__vlabel">Live & Latest</div></div>
                  : <div className="nc__media"><img src={it.image} alt={it.headline} loading="lazy" /><div className="nc__ov" /></div>}
                <div className="nc__body" dir={it.lang === 'ar' ? 'rtl' : 'ltr'}>
                  {it.lang === 'ar' && <div className="nc__lang">عربي</div>}
                  <div className="nc__src">{it.source}</div>
                  <div className="nc__hl">{it.headline}</div>
                  <div className="nc__sm">{it.summary}</div>
                  <div className="nc__time">{it.hoursAgo === 0 ? 'Live' : `${Math.round(it.hoursAgo)}h ago`}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="nc__prog" style={{ width: `${prog}%` }} />
          <div className="nc__ctrl">
            <div className="nc__dots">{items.slice(0, 12).map((_, i) => <button key={i} className={`nc__dot${i === cur ? ' on' : ''}`} onClick={() => goTo(cat, i)} aria-label={`Slide ${i + 1}`} />)}</div>
            <div className="nc__arrows"><button className="nc__ar" onClick={() => goTo(cat, cur - 1)}>←</button><button className="nc__ar" onClick={() => goTo(cat, cur + 1)}>→</button></div>
          </div>
        </div>
        <div className="nc__grid">
          {items.slice(0, 8).map((it, i) => (
            <button key={i} className={`nc__sm-card${i === cur ? ' active' : ''}`} onClick={() => goTo(cat, i)} style={{ textAlign: 'left' }}>
              <div className="nc__sm-img"><img src={it.image} alt="" loading="lazy" /></div>
              <div className="nc__sm-b"><div className="nc__sm-src">{it.source}</div><div className="nc__sm-hl">{it.headline}</div></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
