export function OverheadCoffeeArt({
  variant = 'hero',
  imageSrc = '/images/hero-coffee.jpg',
  imageAlt = 'Daily Brew coffee',
  imagePosition = 'center center',
}) {
  return (
    <div className={`coffee-art coffee-art--${variant}`}>
      <div className={`coffee-photo-frame coffee-photo-frame--${variant}`}>
        <img
          src={imageSrc}
          alt={imageAlt}
          className="coffee-photo-img"
          style={{ objectPosition: imagePosition }}
          loading={variant === 'hero' ? 'eager' : 'lazy'}
        />
      </div>
    </div>
  );
}

export function HeroFeatureIcons() {
  const features = [
    { label: '16h Cold Steep', path: 'M6 10h12v4a6 6 0 0 1-12 0v-4Zm12 1h2a2 2 0 0 1 0 4h-2' },
    { label: 'Zero Sugar', path: 'M8 4h8l-1 14H9L8 4Zm-1 0h10M12 8v6' },
    { label: 'Chilled 2–6°C', path: 'M12 3v18M7 7l5 4 5-4M7 17l5-4 5 4' },
    { label: '100% Arabica', path: 'M12 4c-3.5 0-6 3.6-6 8s2.5 8 6 8 6-3.6 6-8-2.5-8-6-8Zm0 0c-1 4 1 8 0 16' },
  ];

  return (
    <div className="hero-icon-strip" aria-label="Daily Brew highlights">
      {features.map((item) => (
        <div key={item.label} className="hero-icon-box" title={item.label}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={item.path} />
          </svg>
          <span className="hero-icon-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
