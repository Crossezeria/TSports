import type { Product } from '@/lib/types'
import { waLink } from '@/lib/utils'
import Icon from '@/components/ui/Icon'

/** Reusable product card — used on home, shop, category and detail (related) pages. */
export default function ProductCard({ product }: { product: Product }) {
  const badgeClass = product.badgeStyle ? `badge badge--${product.badgeStyle}` : 'badge badge--red'
  return (
    <article className="pcard">
      <a href={`/shop/${product.category}/${product.slug}`} className="pcard__media" aria-label={product.name}>
        <img src={product.image} alt={product.alt} loading="lazy" />
        {product.badge && <span className={badgeClass}>{product.badge}</span>}
        {product.salePrice && <span className="pcard__sale">AED {product.salePrice.toLocaleString()}</span>}
      </a>
      <div className="pcard__body">
        <div className="pcard__cat">{product.categoryLabel}</div>
        <h3 className="pcard__name">
          <a href={`/shop/${product.category}/${product.slug}`}>{product.name}</a>
        </h3>
        <p className="pcard__specs">{product.specs}</p>
        <div className="pcard__footer">
          <div>
            <div className="pcard__price">{product.priceLabel}</div>
            {product.priceNote && <div className="pcard__price-note">{product.priceNote}</div>}
          </div>
          <a href={waLink(`Hi, I'm interested in the ${product.name}`)} className="pcard__cta" target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${product.name}`}>
            <Icon name="whatsapp" size={20} />
          </a>
        </div>
      </div>
    </article>
  )
}
