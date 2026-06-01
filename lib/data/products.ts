import type { Product, CategorySlug } from '@/lib/types'

// ─────────────────────────────────────────────
// Product catalog. Add new products here only —
// routing, listing pages and detail pages all
// derive from this array automatically.
// ─────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  // ── BILLIARD ──────────────────────────────
  {
    slug: '186-multifunction',
    name: 'Table 186',
    category: 'billiard',
    categoryLabel: 'Multi-Function',
    specs: '215×122cm · Grey cloth · Converts to table tennis + dining',
    description: 'A versatile 3-in-1 table that converts between pool, table tennis and a dining surface. Perfect for homes where space is at a premium without compromising on game quality.',
    features: ['3-in-1: pool, table tennis & dining', 'Grey tournament-grade cloth', '215×122cm footprint', 'Includes full accessory set', 'Free delivery in Dubai'],
    price: 4000,
    priceLabel: 'AED 4,000',
    priceNote: 'Free delivery Dubai',
    badge: 'New Arrival',
    badgeStyle: 'red',
    image: 'https://static.wixstatic.com/media/e1c54a_0969f41959574d13a00c2e66fe2f9a6a~mv2.png/v1/fill/w_900,h_675,al_c,q_90/file.png',
    alt: '186 Multi-Functional Billiard Table Dubai',
    inStock: true,
    dimensions: '215 × 122 × 81 cm',
  },
  {
    slug: '9-4m-modern',
    name: 'Table 9-4M',
    category: 'billiard',
    categoryLabel: 'Slate · 9ft',
    specs: '9ft · Black frame · Blue cloth · Slate bed',
    description: 'A modern 9ft slate table with a striking black frame and blue cloth. The slate bed guarantees a true, consistent roll for serious players.',
    features: ['9ft professional size', 'Natural slate bed', 'Modern black skirt design', 'Blue championship cloth', 'Professional installation included'],
    price: 8500,
    priceLabel: 'AED 8,500',
    priceNote: '+ Professional installation',
    badge: '9ft Modern',
    badgeStyle: 'outline',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=900&h=675&auto=format&fit=crop&q=80',
    alt: '9-4M Modern Billiard Table Dubai UAE',
    inStock: true,
    dimensions: '284 × 158 × 81 cm',
  },
  {
    slug: '9-6-1-display',
    name: 'Table 9-6-1',
    category: 'billiard',
    categoryLabel: 'Display Piece · 9ft',
    specs: '9ft · Premium build · Showroom display model',
    description: 'A premium 9ft display model in showroom condition. Limited stock at a reduced price — a rare opportunity on a high-end table.',
    features: ['9ft premium build', 'Showroom display condition', 'Limited stock', 'Full warranty applies', 'Reduced from AED 9,000'],
    price: 8000,
    priceLabel: 'AED 8,000',
    priceNote: 'Save AED 1,000',
    salePrice: 9000,
    badge: 'On Sale',
    badgeStyle: 'amber',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=900&h=675&auto=format&fit=crop&q=80',
    alt: '9-6-1 Billiard Table on Sale Dubai',
    inStock: true,
    dimensions: '284 × 158 × 81 cm',
  },
  {
    slug: '8-3-premium',
    name: 'Table 8-3',
    category: 'billiard',
    categoryLabel: 'Slate · 8ft',
    specs: '8ft · Premium slate · Tournament cloth',
    description: 'An 8ft premium slate table that fits most home game rooms while offering a near-professional playing experience.',
    features: ['8ft slate bed', 'Tournament-grade cloth', 'Solid hardwood frame', 'Leather pockets', '1-year warranty'],
    price: 12000,
    priceLabel: 'AED 12,000',
    priceNote: '+ Professional installation',
    badge: 'Premium',
    badgeStyle: 'outline',
    image: 'https://static.wixstatic.com/media/nsplsh_2d88bf31840a467c8fb571152bd5e45e~mv2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
    alt: '8-3 Premium Slate Billiard Table Dubai',
    inStock: true,
    dimensions: '254 × 142 × 81 cm',
  },
  {
    slug: 'lt-luxury',
    name: 'Table LT',
    category: 'billiard',
    categoryLabel: 'Luxury Edition',
    specs: 'Flagship luxury build · Premium materials',
    description: 'Our flagship luxury billiard table. Hand-finished with premium materials for the most discerning game rooms and executive spaces.',
    features: ['Flagship luxury build', 'Hand-finished detailing', 'Premium hardwoods', 'Bespoke cloth options', 'White-glove installation'],
    price: 20000,
    priceLabel: 'AED 20,000',
    priceNote: 'Flagship model',
    badge: 'Luxury',
    badgeStyle: 'red',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&h=675&auto=format&fit=crop&q=80',
    alt: 'LT Luxury Billiard Table Dubai',
    inStock: true,
    dimensions: '284 × 158 × 81 cm',
  },

  // ── FOOSBALL ──────────────────────────────
  {
    slug: 'foosball-113b',
    name: 'Foosball 113B',
    category: 'foosball',
    categoryLabel: 'Commercial',
    specs: 'Heavy-duty commercial grade',
    description: 'A heavy-duty commercial foosball table built for high-traffic venues, offices and cafes. Smooth telescopic rods and balanced players.',
    features: ['Commercial-grade build', 'Telescopic safety rods', 'Balanced players', 'Coin-op ready (optional)', 'Free delivery Dubai'],
    price: 3200,
    priceLabel: 'AED 3,200',
    priceNote: 'Free delivery Dubai',
    badge: 'Commercial',
    badgeStyle: 'red',
    image: 'https://static.wixstatic.com/media/e1c54a_b12028eef8254c50b50be666b797e78f~mv2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
    alt: 'Foosball Table 113B Commercial Dubai',
    inStock: true,
  },
  {
    slug: 'foosball-186',
    name: 'Foosball 186',
    category: 'foosball',
    categoryLabel: 'Home & Light Commercial',
    specs: 'Modern design · Smooth professional rods',
    description: 'A modern foosball table suited to homes and light-commercial use, with smooth professional rods and a contemporary finish.',
    features: ['Modern design', 'Professional smooth rods', 'Home & light commercial', 'Abacus scorers', 'Free delivery Dubai'],
    price: 2800,
    priceLabel: 'AED 2,800',
    priceNote: 'Free delivery Dubai',
    badge: 'New Arrival',
    badgeStyle: 'green',
    image: 'https://static.wixstatic.com/media/09d08e3ca4ee47f9b0ace60e440cdee5.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
    alt: 'Foosball Table 186 New Arrival Dubai',
    inStock: true,
  },
  {
    slug: 'foosball-x01m',
    name: 'Foosball X01M',
    category: 'foosball',
    categoryLabel: 'Entry Level',
    specs: 'Compact home model',
    description: 'A compact, affordable foosball table ideal for family game rooms and smaller spaces. Limited stock remaining.',
    features: ['Compact footprint', 'Great for families', 'Lightweight & easy to move', 'Low stock remaining', 'Free delivery Dubai'],
    price: 1600,
    priceLabel: 'AED 1,600',
    priceNote: 'Low stock',
    badge: 'Best Value',
    badgeStyle: 'amber',
    image: 'https://images.unsplash.com/photo-1574602903985-4d7dc1975c45?w=900&h=675&auto=format&fit=crop&q=80',
    alt: 'Foosball Table X01M Dubai',
    inStock: true,
  },

  // ── TABLE TENNIS ──────────────────────────
  {
    slug: 'table-tennis-pro',
    name: 'Table Tennis Pro',
    category: 'table-tennis',
    categoryLabel: 'ITTF Approved',
    specs: 'Foldable · Home & club use',
    description: 'An ITTF-approved table tennis table with a foldable design for easy storage. Suitable for home and club play, complete with net set.',
    features: ['ITTF-approved surface', 'Foldable for storage', 'Lockable wheels', 'Net & post set included', 'Multiple sizes available'],
    price: 1200,
    priceLabel: 'AED 1,200+',
    priceNote: 'Multiple sizes',
    badge: 'In Stock',
    badgeStyle: 'green',
    image: 'https://static.wixstatic.com/media/11062b_fb8a7db2872344b1a08c1dc0089a3432~mv2_d_4480_2520_s_4_2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
    alt: 'Table Tennis Table Dubai UAE',
    inStock: true,
  },

  // ── AIR HOCKEY ────────────────────────────
  {
    slug: 'air-hockey-pro',
    name: 'Air Hockey Pro',
    category: 'air-hockey',
    categoryLabel: 'Home & Commercial',
    specs: 'Powerful air blower · Smooth glide',
    description: 'A powerful air hockey table with a high-output blower for fast, smooth puck glide. Available in home and commercial arcade models.',
    features: ['High-output air blower', 'Smooth playfield', 'Electronic scoring', 'Home & commercial models', 'Pushers & pucks included'],
    price: 1800,
    priceLabel: 'AED 1,800+',
    priceNote: 'Multiple sizes',
    badge: 'Air Hockey',
    badgeStyle: 'red',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&h=675&auto=format&fit=crop&q=80',
    alt: 'Air Hockey Table Dubai UAE',
    inStock: true,
  },

  // ── ACCESSORIES ───────────────────────────
  {
    slug: 'billiard-accessories',
    name: 'Billiard Accessory Set',
    category: 'accessories',
    categoryLabel: 'Complete Set',
    specs: 'Cues, chalk, balls, racks & covers',
    description: 'Everything you need to complete your table: cues, chalk, ball sets, racks, brushes and covers. All brands and budgets stocked.',
    features: ['Professional cue sets', 'Tournament ball sets', 'Racks & triangles', 'Table covers', 'Chalk & maintenance kits'],
    price: 50,
    priceLabel: 'AED 50+',
    priceNote: 'Wide range in stock',
    badge: 'Accessories',
    badgeStyle: 'outline',
    image: 'https://static.wixstatic.com/media/nsplsh_5c60e2b194884bd6b0f01f7523fb0e05~mv2.jpg/v1/fill/w_900,h_675,al_c,q_80/file.jpg',
    alt: 'Billiard Accessories Dubai UAE',
    inStock: true,
  },
]

// ── Query helpers (the scalability layer) ────
export const getProduct = (slug: string): Product | undefined =>
  PRODUCTS.find(p => p.slug === slug)

export const productsByCategory = (cat: CategorySlug): Product[] =>
  PRODUCTS.filter(p => p.category === cat)

export const featuredProducts = (limit = 6): Product[] =>
  PRODUCTS.slice(0, limit)

export const relatedProducts = (product: Product, limit = 3): Product[] =>
  PRODUCTS.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, limit)

export const allProductSlugs = (): { category: CategorySlug; slug: string }[] =>
  PRODUCTS.map(p => ({ category: p.category, slug: p.slug }))
