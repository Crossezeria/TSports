import { buildMetadata } from '@/lib/seo'
export const metadata = buildMetadata({ title: 'Page Not Found', description: 'The page you are looking for does not exist.' })

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-numeric)', fontSize: 'clamp(5rem,18vw,12rem)', color: 'var(--red)', lineHeight: 1 }}>404</div>
        <h1 className="heading heading--md">This page took a bad shot</h1>
        <p className="subtitle" style={{ margin: '0 auto 28px' }}>The page you&apos;re looking for isn&apos;t on the table. Let&apos;s get you back in the game.</p>
        <a href="/" className="btn btn--primary btn--arrow">Back to Home</a>
      </div>
    </section>
  )
}
