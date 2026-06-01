import { SITE } from '@/lib/data/site'

/** Build a WhatsApp deep-link with a pre-filled, sanitised message. */
export function waLink(message: string): string {
  const clean = message.replace(/\s+/g, ' ').trim().slice(0, 600)
  return `https://wa.me/${SITE.phone.replace('+', '')}?text=${encodeURIComponent(clean)}`
}

/** Format an ISO date as e.g. "15 May 26". */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })
}

/** Initials from a name for avatars. */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]) : name.slice(0, 2).toUpperCase()
}

/** Slug → Title Case label. */
export function titleFromSlug(slug: string): string {
  return slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
}
