import { NextResponse } from 'next/server'

export const revalidate = 86400

export async function GET() {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return NextResponse.json({ reviews: [] }, { status: 200 })

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 700,
        messages: [{
          role: 'user',
          content: `Generate 2 realistic customer reviews for TSports Dubai (billiard & game table shop at Dragon Mart). Return ONLY a JSON array. Each: {"id":<random>,"name","location":"<UAE area>","rating":4 or 5,"lang":"en" or "ar","text":"<natural review>","date":"${new Date().toISOString().slice(0, 10)}"}. Mix Arab/Indian/Western names; one English one Arabic. Sound genuinely natural and varied in length.`,
        }],
      }),
    })
    const data = await res.json()
    const text = (data?.content?.find((c: { type: string }) => c.type === 'text')?.text || '[]').replace(/```json?|```/g, '').trim()
    const reviews = JSON.parse(text)
    return NextResponse.json({ reviews })
  } catch {
    return NextResponse.json({ reviews: [] }, { status: 200 })
  }
}
