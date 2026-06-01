import type { ReactNode } from 'react'

export default function SectionHeader({
  eyebrow, title, action, center = false,
}: { eyebrow?: string; title: ReactNode; action?: ReactNode; center?: boolean }) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      <div className="reveal">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="heading heading--lg" style={{ marginTop: eyebrow ? 12 : 0 }}>{title}</h2>
      </div>
      {action && <div className="reveal">{action}</div>}
    </div>
  )
}
