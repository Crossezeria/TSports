import { NextResponse } from 'next/server'

// Server-side only — ANTHROPIC_API_KEY never reaches the client.
// Cached for 2h via Next's fetch revalidation + route segment config.
export const revalidate = 7200

export async function GET() {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return NextResponse.json({ news: null, note: 'API key not configured' }, { status: 200 })

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2400,
        messages: [{
          role: 'user',
          content: 'Generate 3 sport news items for EACH category. Return ONLY valid JSON: {"world":[...],"billiard":[...],"football":[...],"basketball":[...]}. Each item: {headline,summary,source,hoursAgo,lang,image}. One of 3 per category must be lang:"ar" with Arabic text; the rest "en". Use realistic image URLs from unsplash. Billiard: WPA/Matchroom/Gulf. Football: PL/CL/UAE league. Basketball: NBA/FIBA. World: Olympic/UAE sport. Context date: late May 2026.',
        }],
      }),
      next: { revalidate: 7200 },
    })
    const data = await res.json()
    const text = (data?.content?.find((c: { type: string }) => c.type === 'text')?.text || '{}').replace(/```json?|```/g, '').trim()
    const news = JSON.parse(text)
    return NextResponse.json({ news }, { headers: { 'Cache-Control': 's-maxage=7200, stale-while-revalidate' } })
  } catch {
    return NextResponse.json({ news: null }, { status: 200 })
  }
}
