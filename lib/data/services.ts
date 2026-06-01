import type { Service } from '@/lib/types'

export const SERVICES: Service[] = [
  {
    slug: 'installation',
    num: '01',
    name: 'Pool Table Installation',
    shortDesc: 'Complete assembly, precision leveling and slate alignment.',
    description: 'Our certified technicians handle complete assembly, precision leveling and slate alignment so every shot rolls true. Available for all table brands across the UAE, with same-day slots in Dubai (extra charges apply).',
    priceLabel: 'AED 400+',
    priceNote: 'From',
    image: 'https://static.wixstatic.com/media/11062b_74483067982a4be7893d2af70f4dab75~mv2.jpeg/v1/fill/w_900,h_675,al_c,q_80/file.jpeg',
  },
  {
    slug: 'relocation',
    num: '02',
    name: 'Table Relocation',
    shortDesc: 'Safe dismantling, transport and reassembly anywhere in the UAE.',
    description: 'Moving home or office? We safely dismantle, transport and reassemble your table with precision releveling at the destination. Pricing depends on table model and locations involved.',
    priceLabel: 'AED 700–1,000',
    priceNote: 'Based on model & location',
    image: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
  },
  {
    slug: 'cloth-replacement',
    num: '03',
    name: 'Cloth Replacement',
    shortDesc: 'Premium billiard cloth, professional stretching and finishing.',
    description: 'Refresh your table with premium billiard cloth in a range of colours. Our team professionally stretches and finishes the surface for a flawless, championship-grade roll. Price varies by table size and cloth chosen.',
    priceLabel: 'AED 1,400–2,300',
    priceNote: 'Based on model & cloth',
    image: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
  },
  {
    slug: 'leveling',
    num: '04',
    name: 'Leveling & Calibration',
    shortDesc: 'Precision leveling using professional equipment.',
    description: 'Even a 1mm variance affects your game. We use professional levelling equipment to calibrate your table to a perfectly flat playing surface.',
    priceLabel: 'AED 500',
    priceNote: 'Flat rate',
    image: 'https://static.wixstatic.com/media/9cffe3fa14064bbcad956b1a55edcc6d.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
  },
  {
    slug: 'repair',
    num: '05',
    name: 'Repair & Maintenance',
    shortDesc: 'Cushion replacement, pocket repair, frame restoration.',
    description: 'We service all brands to championship condition — cushion replacement, pocket repair and full frame restoration. Book a free on-site assessment.',
    priceLabel: 'Free Assessment',
    priceNote: 'Then quoted per job',
    image: 'https://static.wixstatic.com/media/11062b_74483067982a4be7893d2af70f4dab75~mv2.jpeg/v1/fill/w_900,h_675,al_c,q_80/file.jpeg',
  },
]

export const getService = (slug: string): Service | undefined =>
  SERVICES.find(s => s.slug === slug)
