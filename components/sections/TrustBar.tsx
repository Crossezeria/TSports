import Icon, { type IconName } from '@/components/ui/Icon'

const ITEMS: { icon: IconName; main: string; sub: string }[] = [
  { icon: 'truck', main: 'Free UAE Delivery', sub: 'On all tables in Dubai' },
  { icon: 'wrench', main: 'Expert Installation', sub: 'Certified team nationwide' },
  { icon: 'shield', main: '1-Year Warranty', sub: 'On every single table' },
  { icon: 'brief', main: 'Commercial Pricing', sub: 'Hotels, offices & venues' },
]

export default function TrustBar() {
  return (
    <>
      <style>{`
        .trust{background:rgba(255,255,255,.025);border-top:1px solid rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.06)}
        .trust__row{display:flex;align-items:stretch;justify-content:space-between}
        .trust__item{flex:1;display:flex;align-items:center;gap:14px;padding:22px 0;border-right:1px solid rgba(255,255,255,.06)}
        .trust__item:last-child{border-right:none}
        .trust__ic{width:36px;height:36px;background:rgba(208,24,32,.15);border:1px solid rgba(208,24,32,.25);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--red)}
        .trust__main{font-size:13px;font-weight:600;color:var(--white)}
        .trust__sub{font-size:11px;color:var(--gray-light);margin-top:1px}
        @media(max-width:700px){.trust__row{display:grid;grid-template-columns:1fr 1fr}.trust__item{border-right:none;border-bottom:1px solid rgba(255,255,255,.06)}.trust__item:nth-child(odd){border-right:1px solid rgba(255,255,255,.06)}.trust__item:nth-last-child(-n+2){border-bottom:none}}
      `}</style>
      <div className="trust"><div className="container"><div className="trust__row">
        {ITEMS.map(i => (
          <div key={i.main} className="trust__item">
            <span className="trust__ic"><Icon name={i.icon} size={20} /></span>
            <div><div className="trust__main">{i.main}</div><div className="trust__sub">{i.sub}</div></div>
          </div>
        ))}
      </div></div></div>
    </>
  )
}
