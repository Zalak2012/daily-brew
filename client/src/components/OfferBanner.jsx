import { isOfferActive } from '../utils/offerVisibility';

export default function OfferBanner({ offer, currentDate }) {
  if (!isOfferActive(offer, currentDate)) {
    return null;
  }

  return (
    <aside className="offer-banner" role="region" aria-label="Active promotional offer">
      <div className="offer-banner-inner">
        <div className="offer-banner-copy">
          <span className="offer-pill">Limited Offer</span>
          <strong className="offer-title">{offer.title}</strong>
          <span className="offer-desc">{offer.description}</span>
        </div>
        <div className="offer-dates">
          Valid {offer.startDate} to {offer.endDate}
        </div>
      </div>
    </aside>
  );
}
