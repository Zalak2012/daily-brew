/**
 * Format a Date object into local YYYY-MM-DD string.
 */
export function toLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Determine if an offer is currently active based on inclusive [startDate, endDate].
 */
export function isOfferActive(offer, now = new Date()) {
  if (!offer || !offer.title || !offer.startDate || !offer.endDate) {
    return false;
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(offer.startDate) || !dateRegex.test(offer.endDate)) {
    return false;
  }

  if (offer.startDate > offer.endDate) {
    return false;
  }

  const currentDate = typeof now === 'string' ? now : toLocalDateString(now);
  return currentDate >= offer.startDate && currentDate <= offer.endDate;
}
