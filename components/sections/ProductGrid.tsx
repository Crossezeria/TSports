import type { Product } from '@/lib/types'
import ProductCard from '@/components/product/ProductCard'

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid-products">
      {products.map(p => <ProductCard key={p.slug} product={p} />)}
    </div>
  )
}
