import Section from '@/components/ui/Section'

const STEPS = [
  { n: '01', t: 'Choose Your Table', d: 'Visit Dragon Mart or browse online. WhatsApp us for a free size consultation.' },
  { n: '02', t: 'Confirm & Schedule', d: 'Transparent pricing confirmed. Pick your slot — 7 days a week.' },
  { n: '03', t: 'Expert Installation', d: 'Our certified team assembles and precision-levels your table.' },
  { n: '04', t: 'Play & Enjoy', d: '1-year warranty and lifetime support begins from day one.' },
]

export default function Process() {
  return (
    <Section variant="dark" id="process">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow">How It Works</span>
          <h2 className="heading heading--lg" style={{ marginTop: 14 }}>From Order to <em>First Break</em></h2>
        </div>
        <style>{`
          .proc{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(255,255,255,.06)}
          @media(max-width:760px){.proc{grid-template-columns:1fr 1fr}}
          .proc__s{background:linear-gradient(145deg,rgba(22,22,26,.9),rgba(14,14,18,.95));padding:clamp(24px,4vw,42px) clamp(18px,3vw,28px);position:relative;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.06);transition:background .3s}
          .proc__s:hover{background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.01));backdrop-filter:blur(12px)}
          .proc__n{font-family:var(--font-numeric);font-size:3.8rem;color:rgba(255,255,255,.18);letter-spacing:.06em;line-height:1;margin-bottom:18px}
          .proc__t{font-size:15px;font-weight:600;color:var(--white);margin-bottom:9px}
          .proc__d{font-size:13px;color:var(--gray-light);line-height:1.7}
          .proc__bar{position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--red);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease)}
          .proc__s:hover .proc__bar{transform:scaleX(1)}
        `}</style>
        <div className="proc">
          {STEPS.map((s, i) => (
            <div key={s.n} className={`proc__s reveal delay-${i + 1}`}>
              <div className="proc__n">{s.n}</div>
              <div className="proc__t">{s.t}</div>
              <div className="proc__d">{s.d}</div>
              <span className="proc__bar" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
