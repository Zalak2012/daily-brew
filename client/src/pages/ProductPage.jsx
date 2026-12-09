import { useState } from 'react';
import { OverheadCoffeeArt } from '../components/CoffeeVisuals';

function StarRating({ rating }) {
  const filled = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(filled)}
      {'☆'.repeat(Math.max(0, 5 - filled))}
    </span>
  );
}

export default function ProductPage({ product, products, onSelectProduct }) {
  const [quantity, setQuantity] = useState(1);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [addedNotice, setAddedNotice] = useState(false);

  if (!product) {
    return null;
  }

  const savings = product.mrp - product.price;
  const discountPercent = product.mrp > 0 ? Math.round((savings / product.mrp) * 100) : 0;

  function handleAddToBag() {
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  }

  return (
    <div className="product-page">
      {/* Functional product switcher */}
      <div className="product-switcher" role="tablist" aria-label="Select cold brew flavor">
        {products.map((item) => {
          const isActive = item.slug === product.slug;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`switcher-tab ${isActive ? 'switcher-tab--active' : ''}`}
              onClick={() => {
                setQuantity(1);
                setOpenFaqIndex(0);
                setAddedNotice(false);
                onSelectProduct(item.slug);
              }}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Product hero in frosted latte aesthetic */}
      <section className="product-hero">
        <div className="product-hero-media">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <OverheadCoffeeArt
            variant="feature"
            imageSrc={product.image}
            imageAlt={product.imageAlt || product.name}
            imagePosition={product.imagePosition || 'center center'}
          />
          <div className="floating-price-chip">
            {product.currency}
            {product.price}
          </div>
        </div>

        <div className="product-hero-details">
          <p className="product-roast">{product.roastProfile}</p>
          <h1 className="product-title">{product.name}</h1>
          <p className="product-pack-size">{product.packSize}</p>

          <div className="rating-row">
            <StarRating rating={product.reviewsSummary.averageRating} />
            <span className="rating-score">{product.reviewsSummary.averageRating}</span>
            <span className="rating-count">
              ({product.reviewsSummary.totalReviews} verified reviews)
            </span>
          </div>

          <p className="product-tagline">{product.tagline}</p>

          <div className="pricing-block">
            <span className="price-current price-current--lg">
              {product.currency}
              {product.price}
            </span>
            <span className="price-mrp price-mrp--lg">
              {product.currency}
              {product.mrp}
            </span>
            {savings > 0 && (
              <span className="price-savings">
                Save {product.currency}
                {savings} ({discountPercent}% off)
              </span>
            )}
          </div>

          <div className="dietary-tags">
            <span className="tag-pill">{product.caffeinePerBottle}</span>
            {product.dietaryTags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>

          <div className="purchase-row">
            <div className="qty-control" aria-label="Pack quantity">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button type="button" className="btn-espresso-pill btn-add" onClick={handleAddToBag}>
              Add {quantity} Pack{quantity > 1 ? 's' : ''} — {product.currency}
              {product.price * quantity}
            </button>
          </div>

          {addedNotice && (
            <p className="bag-feedback" role="status">
              Added {quantity} × {product.name} ({product.packSize}) to your bag.
            </p>
          )}

          <p className="storage-callout">
            <strong>Storage:</strong> {product.storageNote}
          </p>
        </div>
      </section>

      {/* Three Product Benefits */}
      <section className="detail-section" aria-labelledby="benefits-heading">
        <h2 id="benefits-heading" className="section-title">
          Why You Will Love It
        </h2>
        <div className="benefits-grid">
          {product.benefits.map((benefit) => (
            <article key={benefit.title} className="info-card">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Ingredients + Serving Instructions */}
      <section className="two-col-section">
        <article className="info-card">
          <h2 className="section-title">Ingredients</h2>
          <ul className="clean-list">
            {product.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="info-card">
          <h2 className="section-title">Serving Instructions</h2>
          <ol className="numbered-list">
            {product.servingInstructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      {/* Four FAQs */}
      <section className="detail-section" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-title">
          Frequently Asked Questions
        </h2>
        <div className="faq-list">
          {product.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="faq-answer">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="detail-section" aria-labelledby="reviews-heading">
        <div className="reviews-header">
          <div>
            <h2 id="reviews-heading" className="section-title">
              Customer Reviews
            </h2>
            <p className="reviews-summary-line">
              <StarRating rating={product.reviewsSummary.averageRating} />{' '}
              <strong>{product.reviewsSummary.averageRating} / 5</strong> across{' '}
              {product.reviewsSummary.totalReviews} verified buyers
            </p>
          </div>
        </div>

        <div className="reviews-grid">
          {product.reviews.map((review) => (
            <article key={review.id} className="info-card review-card">
              <div className="review-top">
                <StarRating rating={review.rating} />
                <span className="review-date">{review.date}</span>
              </div>
              <h3 className="review-title">{review.title}</h3>
              <p className="review-comment">{review.comment}</p>
              <p className="review-author">
                {review.author} • {review.city}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
