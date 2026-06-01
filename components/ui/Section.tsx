import type { ReactNode } from 'react'

type Variant = 'default' | 'alt' | 'dark' | 'green'

export default function Section({
  children, variant = 'default', id, className = '',
}: { children: ReactNode; variant?: Variant; id?: string; className?: string }) {
  const v = variant === 'default' ? '' : ` section--${variant}`
  return <section id={id} className={`section${v} ${className}`}>{children}</section>
}
