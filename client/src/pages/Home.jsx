import { HeroFeatureIcons, OverheadCoffeeArt } from '../components/CoffeeVisuals';
import ProductCard from '../components/ProductCard';

export default function Home({ products, onSelectProduct, onOpenChat }) {
  const featuredProduct = products[0];
  const secondaryProduct = products[1] || products[0];

  return (
    <div className="home-page">
      {/* Section 1: Hero (matches reference top hero with overhead cup + 4 icon boxes) */}
      <section className="ref-hero">
        <div className="ref-hero-copy">
          <h1>
            Cold Brew
            <br />
            The Best For You
          </h1>
          <p className="ref-hero-sub">
            Slow-steeped 16 hours using 100% single-origin Chikmagalur Arabica beans and
            double-filtered RO water. Ready to drink, chilled, and zero added sugar.
          </p>
          <div className="ref-hero-cta-row">
            <button
              type="button"
              className="btn-espresso-pill"
              onClick={() => onSelectProduct(featuredProduct.slug)}
            >
              View Menu
            </button>
            <button
              type="button"
              className="btn-caramel-pill"
              onClick={onOpenChat}
            >
              Ask Brew Buddy
            </button>
          </div>
          <HeroFeatureIcons />
        </div>

        <div className="ref-hero-media">
          <OverheadCoffeeArt
            variant="hero"
            imageSrc="/images/hero-coffee.jpg"
            imageAlt="Daily Brew freshly poured coffee cup on a saucer"
            imagePosition="center 72%"
          />
        </div>
      </section>

      {/* Section 2: Overlapping Product Cards + Editorial Split */}
      <section className="ref-split-showcase" aria-labelledby="catalog-heading">
        <div className="ref-cards-pair">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        <div className="ref-editorial-block">
          <h2 id="catalog-heading">Crafted for Smooth, Low-Acid Daily Energy</h2>
          <p>
            Every 200 ml bottle delivers roughly {featuredProduct.caffeinePerBottle} with up to
            60% lower acidity than hot-brewed coffee. Switch between Classic and Hazelnut
            6-packs to explore full nutrition, serving ideas, FAQs, and verified buyer reviews.
          </p>
          <button
            type="button"
            className="btn-caramel-pill"
            onClick={() => onSelectProduct(featuredProduct.slug)}
          >
            Explore {featuredProduct.shortName || featuredProduct.name}
          </button>
        </div>
      </section>

      {/* Section 3: Editorial Left + Roasted Beans & Floating Price Tag Right */}
      <section className="ref-bean-feature">
        <div className="ref-editorial-block">
          <h2>Roasted Arabica Steeped Cold for 16 Hours</h2>
          <p>
            No dilution required and zero artificial preservatives. Keep chilled between
            2–6°C, shake gently, and pour straight over ice—or pair with cold oat milk for a
            velvety café-style iced latte at home.
          </p>
          <button
            type="button"
            className="btn-caramel-pill"
            onClick={() => onSelectProduct(secondaryProduct.slug)}
          >
            Try {secondaryProduct.shortName || secondaryProduct.name}
          </button>
        </div>

        <div className="ref-bean-media">
          <OverheadCoffeeArt
            variant="feature"
            imageSrc={secondaryProduct.image}
            imageAlt={secondaryProduct.imageAlt || secondaryProduct.name}
            imagePosition={secondaryProduct.imagePosition || 'center center'}
          />
          <div className="floating-price-chip">
            {secondaryProduct.currency}
            {secondaryProduct.price}
          </div>
        </div>
      </section>

      {/* Section 4: Bottom Brew Buddy Strip (matches "Let's Talk / Want to Reserve a Table?") */}
      <section className="ref-talk-strip">
        <div>
          <p className="ref-talk-eyebrow">LET&apos;S TALK</p>
          <h2 className="ref-talk-title">Questions About Brew, Storage, or Orders?</h2>
          <p className="ref-talk-sub">
            Chat with Brew Buddy for instant answers in English or Hinglish—storage tips,
            caffeine info, active offers, or order support handover.
          </p>
        </div>
        <button
          type="button"
          className="btn-espresso-pill"
          onClick={onOpenChat}
        >
          Ask Brew Buddy
        </button>
      </section>
    </div>
  );
}
