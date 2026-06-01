'use client'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import Icon from '@/components/ui/Icon'

const WorldMap = dynamic(() => import('./WorldMap'), { ssr: false })

export default function CountriesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.classList.toggle('no-scroll', open)
    return () => { document.removeEventListener('keydown', k); document.body.classList.remove('no-scroll') }
  }, [open, onClose])

  return (
    <>
      <style>{`
        .cm{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.8);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;visibility:hidden;transition:.35s}
        .cm.open{opacity:1;visibility:visible}
        .cm__box{background:linear-gradient(145deg,rgba(14,14,18,.96),rgba(8,8,12,.98));backdrop-filter:blur(32px);border:1px solid rgba(255,255,255,.12);box-shadow:var(--glass-inner),0 32px 80px rgba(0,0,0,.6);max-width:980px;width:100%;max-height:88vh;display:flex;flex-direction:column;transform:translateY(24px);transition:transform .4s var(--ease)}
        .cm.open .cm__box{transform:none}
        .cm__hd{display:flex;align-items:center;justify-content:space-between;padding:22px 28px;border-bottom:1px solid rgba(255,255,255,.09);background:linear-gradient(180deg,rgba(255,255,255,.05),transparent)}
        .cm__t{font-family:var(--font-display);font-size:1.5rem;color:var(--white)}
        .cm__s{font-size:.8125rem;color:var(--gray-light);margin-top:3px}
        .cm__x{width:36px;height:36px;border:1px solid rgba(255,255,255,.14);color:var(--white);display:flex;align-items:center;justify-content:center;transition:.2s}
        .cm__x:hover{background:var(--red);border-color:var(--red)}
        .cm__body{overflow-y:auto;flex:1}
        .cm__foot{display:flex;gap:20px;padding:14px 28px;border-top:1px solid rgba(255,255,255,.07);font-size:11.5px;color:var(--gray-light)}
        .cm__dot{width:7px;height:7px;border-radius:50%;margin-top:4px}
      `}</style>
      <div className={`cm${open ? ' open' : ''}`} onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="cm__box" role="dialog" aria-modal="true" aria-label="Delivery coverage">
          <div className="cm__hd">
            <div><div className="cm__t">TSports Delivery Coverage</div><div className="cm__s">7 UAE Emirates · 60 Countries Worldwide</div></div>
            <button className="cm__x" onClick={onClose} aria-label="Close"><Icon name="close" size={16} /></button>
          </div>
          <div className="cm__body">{open && <WorldMap />}</div>
          <div className="cm__foot">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><span className="cm__dot" style={{ background: 'var(--red)' }} />Countries where we shipped to</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><span className="cm__dot" style={{ background: 'rgba(255,255,255,.2)' }} />Didn&apos;t ship yet</div>
          </div>
        </div>
      </div>
    </>
  )
}
