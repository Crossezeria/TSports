import type { Category } from '@/lib/types'

export const CATEGORIES: Category[] = [
  {
    slug: 'billiard',
    name: 'Billiard & Pool Tables',
    shortName: 'Billiard',
    tagline: 'Premium Range',
    description: 'Slate and MDF pool tables in 7ft, 8ft and 9ft. Snooker tables and multi-function models. Professional installation included across UAE.',
    heroImage: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_85/file.jpg',
    thumb: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_1200,h_1100,al_c,q_80/file.jpg',
    featured: true,
  },
  {
    slug: 'foosball',
    name: 'Foosball Tables',
    shortName: 'Foosball',
    tagline: 'Family Game Room',
    description: 'Home and commercial-grade foosball tables. Heavy-duty rods, balanced players and competition surfaces from AED 1,400.',
    heroImage: 'https://static.wixstatic.com/media/e1c54a_b12028eef8254c50b50be666b797e78f~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_85/file.jpg',
    thumb: 'https://static.wixstatic.com/media/e1c54a_b12028eef8254c50b50be666b797e78f~mv2.jpg/v1/fill/w_800,h_560,al_c,q_80/file.jpg',
    featured: true,
  },
  {
    slug: 'table-tennis',
    name: 'Table Tennis Tables',
    shortName: 'Table Tennis',
    tagline: 'Fast & Exciting',
    description: 'ITTF-approved table tennis tables. Foldable home models and tournament-grade club tables. Full accessory sets available.',
    heroImage: 'https://static.wixstatic.com/media/11062b_fb8a7db2872344b1a08c1dc0089a3432~mv2_d_4480_2520_s_4_2.jpg/v1/fill/w_1600,h_900,al_c,q_85/file.jpg',
    thumb: 'https://static.wixstatic.com/media/11062b_fb8a7db2872344b1a08c1dc0089a3432~mv2_d_4480_2520_s_4_2.jpg/v1/fill/w_800,h_560,al_c,q_80/file.jpg',
    featured: true,
  },
  {
    slug: 'air-hockey',
    name: 'Air Hockey Tables',
    shortName: 'Air Hockey',
    tagline: 'Arcade at Home',
    description: 'Powerful blower motors and smooth playfields. Home and commercial arcade air hockey tables for all ages.',
    heroImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&h=900&auto=format&fit=crop&q=85',
    thumb: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=560&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    slug: 'trampolines',
    name: 'Trampolines & Outdoor',
    shortName: 'Trampolines',
    tagline: 'Outdoor Fun',
    description: 'Garden trampolines with safety enclosures, plus court and field sport equipment for homes and schools.',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&h=900&auto=format&fit=crop&q=85',
    thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=560&auto=format&fit=crop&q=80',
    featured: false,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    shortName: 'Accessories',
    tagline: 'Complete Your Setup',
    description: 'Cues, chalk, balls, racks, covers, lighting and replacement parts for every table and game.',
    heroImage: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_1600,h_900,al_c,q_85/file.jpg',
    thumb: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_800,h_560,al_c,q_80/file.jpg',
    featured: false,
  },
]

export const getCategory = (slug: string): Category | undefined =>
  CATEGORIES.find(c => c.slug === slug)

export const featuredCategories = (): Category[] =>
  CATEGORIES.filter(c => c.featured)
