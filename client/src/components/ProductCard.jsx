import { OverheadCoffeeArt } from './CoffeeVisuals';

export function ProductBottleVisual({ product, compact = false }) {
  return (
    <div className={`product-visual ${compact ? 'product-visual--compact' : ''}`}>
      <OverheadCoffeeArt
        variant={compact ? 'card' : 'feature'}
        imageSrc={product.image}
        imageAlt={product.imageAlt || product.name}
        imagePosition={product.imagePosition || 'center center'}
      />
    </div>
  );
}

export default function ProductCard({ product, onSelect }) {
  const savings = product.mrp - product.price;

  return (
    <article className="ref-product-card">
      <div className="ref-card-orb">
        <OverheadCoffeeArt
          variant="card"
          imageSrc={product.image}
          imageAlt={product.imageAlt || product.name}
          imagePosition={product.imagePosition || 'center center'}
        />
      </div>

      <div className="ref-card-content">
        <div className="ref-card-heading-row">
          <h3 className="ref-card-title">{product.shortName || product.name}</h3>
          {product.badge && <span className="ref-card-badge">{product.badge}</span>}
        </div>

        <p className="ref-card-sub">{product.packSize} • {product.caffeinePerBottle}</p>
        <p className="ref-card-desc">{product.tagline}</p>

        <div className="ref-card-actions">
          <button
            type="button"
            className="ref-icon-btn"
            onClick={() => onSelect(product.slug)}
            aria-label={`View ${product.name}`}
            title="View pack details"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
              <path d="M3 4h2l2.4 11h10.8l1.8-7H6.2" />
            </svg>
          </button>
          <button
            type="button"
            className="ref-icon-btn"
            onClick={() => onSelect(product.slug)}
            aria-label={`See ${product.name} reviews and benefits`}
            title={savings > 0 ? `Save ${product.currency}${savings}` : 'View details'}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="ref-price-pill"
        onClick={() => onSelect(product.slug)}
      >
        {product.currency}
        {product.price}
      </button>
    </article>
  );
}
