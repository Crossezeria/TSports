import { waLink } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

export default function WhatsAppFloat() {
  return (
    <a href={waLink("Hi, I'm interested in your products")} target="_blank" rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 500, width: 58, height: 58, background: 'var(--wa)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 28px rgba(37,211,102,.32)' }}>
      <span style={{ position: 'absolute', inset: -5, borderRadius: '50%', border: '1.5px solid rgba(37,211,102,.28)', animation: 'waring 2.5s ease-out infinite' }} />
      <span style={{ color: '#fff', display: 'flex' }}><Icon name="whatsapp" size={26} /></span>
    </a>
  )
}
