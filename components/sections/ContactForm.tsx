'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const phone = (fd.get('phone') as string || '').trim()
    if (!phone) return
    const parts = [
      'Hi! Quote request via TSports website.',
      fd.get('fname') ? `Name: ${(fd.get('fname') as string).trim()}` : '',
      `Phone: ${phone}`,
      `Interested in: ${fd.get('product') || 'General inquiry'}`,
      `Location: ${fd.get('location') || 'UAE'}`,
      fd.get('message') ? `Message: ${(fd.get('message') as string).trim().slice(0, 400)}` : '',
    ].filter(Boolean)
    window.open(`https://wa.me/971559184887?text=${encodeURIComponent(parts.join('\n'))}`, '_blank', 'noopener')
    setSent(true); setTimeout(() => setSent(false), 4500)
  }
  return (
    <form onSubmit={submit}>
      <div className="field-row">
        <div><label className="field-label">First Name</label><input name="fname" className="field" placeholder="Ahmed" autoComplete="given-name" maxLength={60} /></div>
        <div><label className="field-label">Last Name</label><input name="lname" className="field" placeholder="Al Rashidi" autoComplete="family-name" maxLength={60} /></div>
      </div>
      <div style={{ marginBottom: 14 }}><label className="field-label">Phone / WhatsApp *</label><input name="phone" type="tel" className="field" placeholder="+971 50 XXX XXXX" required autoComplete="tel" maxLength={30} /></div>
      <div className="field-row">
        <div><label className="field-label">Product Interest</label>
          <select name="product" className="field"><option value="">Select category</option><option>Pool / Billiard Table</option><option>Snooker Table</option><option>Foosball Table</option><option>Table Tennis Table</option><option>Air Hockey Table</option><option>Trampoline</option><option>Installation Service</option><option>Table Relocation</option><option>Full Game Room</option></select></div>
        <div><label className="field-label">Location</label>
          <select name="location" className="field"><option value="">Select emirate</option><option>Dubai</option><option>Abu Dhabi</option><option>Sharjah</option><option>Ajman</option><option>Umm Al Quwain</option><option>Ras Al Khaimah</option><option>Fujairah</option></select></div>
      </div>
      <div style={{ marginBottom: 18 }}><label className="field-label">Tell us about your space</label><textarea name="message" className="field" placeholder="Room dimensions, preferred size, budget range..." maxLength={500} /></div>
      <button type="submit" className="btn btn--block" style={{ background: sent ? 'var(--wa)' : 'var(--red)', color: '#fff' }}>
        {sent ? '✓ Sent — we\'ll respond shortly' : 'Send Quote Request →'}
      </button>
    </form>
  )
}
