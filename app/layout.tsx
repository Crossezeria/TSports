import type { Metadata } from 'next'
import './globals.css'
import { SITE } from '@/lib/data/site'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import Reveal from '@/components/ui/Reveal'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'TSports Dubai – Pool Tables, Billiard Tables & Game Room Equipment UAE | Dragon Mart',
    template: '%s | TSports Dubai',
  },
  description: "Dubai's trusted specialists in pool tables, billiard tables, foosball, table tennis & game room equipment. Professional installation across UAE. Visit us at Dragon Mart.",
  keywords: ['pool tables Dubai', 'billiard tables UAE', 'pool table installation Dubai', 'snooker tables UAE', 'foosball tables Dubai', 'game room equipment UAE', 'Dragon Mart sports'],
  authors: [{ name: SITE.legalName }],
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.name,
  description: 'Pool tables, billiard tables, foosball, table tennis and professional installation services in Dubai UAE',
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.line1, addressLocality: SITE.address.city, addressCountry: 'AE', postalCode: SITE.address.postcode },
  telephone: SITE.phone,
  email: SITE.email,
  url: SITE.url,
  openingHours: ['Su-Th 10:00-22:00', 'Fr-Sa 10:00-23:00'],
  priceRange: 'AED 50–20,000',
  areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  image: 'https://static.wixstatic.com/media/9cffe3fa14064bbcad956b1a55edcc6d.jpg',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Bebas+Neue&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Reveal />
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
