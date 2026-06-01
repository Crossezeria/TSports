import type { Article } from '@/lib/types'

export const ARTICLES: Article[] = [
  {
    slug: 'how-to-choose-pool-table-size-dubai',
    title: 'How to Choose the Right Pool Table Size for Your Dubai Home',
    excerpt: 'Room dimensions, cue clearance and table sizes explained — so you buy once and buy right.',
    body: [
      'Choosing a pool table starts not with the table, but with your room. The single most common mistake we see in Dubai homes is buying a table that is too large for the space, leaving no room to take a proper shot.',
      'The rule of thumb is to allow for the length of a cue (around 1.45m) plus elbow room on every side of the table. For a 7ft table you want approximately 5.5m × 4m of clear floor; for an 8ft table, about 6m × 4.5m; and for a full 9ft table, closer to 6.4m × 5m.',
      'If your room is tight, a shorter cue or a 7ft table is the sensible choice. Multi-function tables — which convert between pool, table tennis and dining — are also popular in apartments where a dedicated games room is not an option.',
      'Our team offers free room assessments. Send us your dimensions over WhatsApp and we will recommend the largest table that still gives you comfortable play on every side.',
    ],
    author: 'TSports Team',
    date: '2026-05-20',
    readMins: 4,
    category: 'Buying Guides',
    image: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_1200,h_675,al_c,q_80/file.jpg',
    tags: ['pool tables', 'buying guide', 'dubai'],
  },
  {
    slug: 'slate-vs-mdf-pool-tables',
    title: 'Slate vs MDF Pool Tables: Which Should You Buy?',
    excerpt: 'The playing surface is the heart of any table. Here is how slate and MDF really compare.',
    body: [
      'The bed of a pool table — the surface beneath the cloth — determines how true the ball rolls. There are two main materials: natural slate and engineered MDF.',
      'Slate is a quarried stone, ground perfectly flat. It is heavy, durable and delivers the consistent, predictable roll that serious players expect. Virtually every tournament table in the world uses slate. The trade-offs are weight and price.',
      'MDF (medium-density fibreboard) is an engineered wood. It is lighter, more affordable and perfectly suitable for casual family play. Over many years and in humid conditions it can be less stable than slate, but for most homes it performs well.',
      'Our guidance: if you play often or want a table that lasts decades, choose slate. If budget and portability matter more, a quality MDF table is a smart buy. We stock both and are happy to let you feel the difference in our showroom.',
    ],
    author: 'TSports Team',
    date: '2026-05-08',
    readMins: 5,
    category: 'Buying Guides',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1200&h=675&auto=format&fit=crop&q=80',
    tags: ['pool tables', 'slate', 'mdf'],
  },
  {
    slug: 'pool-table-maintenance-tips',
    title: '5 Maintenance Tips to Keep Your Pool Table Playing Like New',
    excerpt: 'Simple habits that protect your investment and keep the cloth fast for years.',
    body: [
      'A pool table is a long-term investment. With a little care it will play beautifully for decades. Here are five habits worth adopting.',
      'First, brush the cloth in a single direction after play to lift chalk dust and prevent it working into the fibres. Second, always use a fitted cover when the table is not in use — dust and sunlight are the cloth\'s enemies.',
      'Third, keep drinks off the rails. Liquid is the most common cause of cloth replacement we see. Fourth, control humidity where you can; slate is stable but the frame and cloth prefer consistent conditions.',
      'Finally, have the table re-levelled if you ever notice the ball drifting. Floors settle over time, and a professional re-level restores a true roll. We offer levelling from AED 500 across the UAE.',
    ],
    author: 'TSports Team',
    date: '2026-04-25',
    readMins: 3,
    category: 'Care & Maintenance',
    image: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_1200,h_675,al_c,q_80/file.jpg',
    tags: ['maintenance', 'care', 'cloth'],
  },
]

export const getArticle = (slug: string): Article | undefined =>
  ARTICLES.find(a => a.slug === slug)
