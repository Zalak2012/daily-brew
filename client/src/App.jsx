import { useState } from 'react';
import classicProduct from '../../product-data/classic.json';
import hazelnutProduct from '../../product-data/hazelnut.json';
import offerData from '../../product-data/offer.json';
import Chatbot from './components/Chatbot';
import OfferBanner from './components/OfferBanner';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';

const PRODUCTS = [classicProduct, hazelnutProduct];

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [chatOpen, setChatOpen] = useState(false);

  const selectedProduct =
    PRODUCTS.find((p) => p.slug === activeView) || PRODUCTS[0];

  function handleSelectProduct(slug) {
    setActiveView(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app-backdrop">
      <OfferBanner offer={offerData} />

      <div className="app-frame">
        <header className="site-header">
          <div className="site-header-inner">
            <button
              type="button"
              className="brand-logo"
              onClick={() => setActiveView('home')}
            >
              <span className="brand-title-row">
                <span>Daily Brew</span>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 10h11v4a5.5 5.5 0 0 1-11 0v-4Zm11 1h2a2 2 0 0 1 0 4h-2" />
                  <path d="M8 5v2M11 4v3" />
                </svg>
              </span>
              <span className="brand-tagline">Wake up to something smooth.</span>
            </button>

            <nav className="main-nav" aria-label="Primary navigation">
              <button
                type="button"
                className={`nav-link ${activeView === 'home' ? 'nav-link--active' : ''}`}
                onClick={() => setActiveView('home')}
              >
                Home
              </button>
              {PRODUCTS.map((product) => (
                <button
                  key={product.slug}
                  type="button"
                  className={`nav-link ${activeView === product.slug ? 'nav-link--active' : ''}`}
                  onClick={() => handleSelectProduct(product.slug)}
                >
                  {product.shortName || product.name}
                </button>
              ))}
              <button
                type="button"
                className="btn-espresso-pill nav-pill-cta"
                onClick={() => setChatOpen((open) => !open)}
              >
                Brew Buddy
              </button>
            </nav>
          </div>
        </header>

        <main className="main-content">
          {activeView === 'home' ? (
            <Home
              products={PRODUCTS}
              onSelectProduct={handleSelectProduct}
              onOpenChat={() => setChatOpen(true)}
            />
          ) : (
            <ProductPage
              product={selectedProduct}
              products={PRODUCTS}
              onSelectProduct={handleSelectProduct}
            />
          )}
        </main>

        <footer className="site-footer">
          <div className="site-footer-grid">
            <div className="footer-col">
              <p className="footer-brand">Daily Brew</p>
              <p className="footer-tagline">Wake up to something smooth.</p>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">Our Products</h3>
              <ul className="footer-links">
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <button
                      type="button"
                      className="footer-link-btn"
                      onClick={() => handleSelectProduct(product.slug)}
                    >
                      {product.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">Customer Care</h3>
              <ul className="footer-links">
                <li>Ships in 1–2 business days</li>
                <li>Free shipping above ₹499</li>
                <li>Keep chilled at 2–6°C</li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">Support</h3>
              <p className="footer-meta">
                support@dailybrew.in
                <br />
                Ask Brew Buddy AI anytime using the chat button.
              </p>
            </div>
          </div>
        </footer>
      </div>

      <Chatbot isOpen={chatOpen} onToggle={() => setChatOpen((open) => !open)} />
    </div>
  );
}
