import type { Metadata } from 'next'
import { SITE } from '@/lib/data/site'

interface SeoArgs {
  title: string
  description: string
  path?: string
  image?: string
}

/** Consistent metadata builder used by every page. */
export function buildMetadata({ title, description, path = '', image }: SeoArgs): Metadata {
  const url = `${SITE.url}${path}`
  const ogImage = image || 'https://static.wixstatic.com/media/9cffe3fa14064bbcad956b1a55edcc6d.jpg'
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_AE',
      url,
      siteName: SITE.name,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  }
}
