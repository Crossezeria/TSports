import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'wa'

export default function Button({
  href, children, variant = 'primary', arrow = false, block = false, external = false, className = '',
}: {
  href: string; children: ReactNode; variant?: Variant
  arrow?: boolean; block?: boolean; external?: boolean; className?: string
}) {
  const cls = `btn btn--${variant}${arrow ? ' btn--arrow' : ''}${block ? ' btn--block' : ''} ${className}`
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return <a href={href} className={cls} {...ext}>{children}</a>
}
