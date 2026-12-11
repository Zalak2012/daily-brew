const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const PRODUCT_DATA_DIR = path.resolve(__dirname, '../../product-data');
const OFFER_VISIBILITY_PATH = path.resolve(__dirname, '../../client/src/utils/offerVisibility.js');

test('Product JSON files satisfy Part A schema requirements', () => {
  const classic = JSON.parse(fs.readFileSync(path.join(PRODUCT_DATA_DIR, 'classic.json'), 'utf-8'));
  const hazelnut = JSON.parse(fs.readFileSync(path.join(PRODUCT_DATA_DIR, 'hazelnut.json'), 'utf-8'));

  assert.equal(classic.name, 'Daily Brew Classic Cold Brew');
  assert.equal(classic.packSize, '200 ml × 6 pack');
  assert.equal(classic.price, 540);
  assert.equal(classic.mrp, 600);

  assert.equal(hazelnut.name, 'Daily Brew Hazelnut Cold Brew');

  for (const product of [classic, hazelnut]) {
    assert.equal(product.benefits.length, 3, `${product.id} must have 3 benefits`);
    assert.ok(Array.isArray(product.ingredients) && product.ingredients.length >= 2);
    assert.ok(Array.isArray(product.servingInstructions) && product.servingInstructions.length >= 3);
    assert.equal(product.faqs.length, 4, `${product.id} must have 4 FAQs`);
    assert.ok(Array.isArray(product.reviews) && product.reviews.length >= 3);
    assert.ok(product.reviewsSummary && typeof product.reviewsSummary.averageRating === 'number');
  }
});

test('Offer banner visibility activates only within [startDate, endDate]', async () => {
  const offer = JSON.parse(fs.readFileSync(path.join(PRODUCT_DATA_DIR, 'offer.json'), 'utf-8'));
  assert.ok(offer.title && offer.description && offer.startDate && offer.endDate);

  const { isOfferActive } = await import(pathToFileURL(OFFER_VISIBILITY_PATH).href);

  // Before start date
  assert.equal(isOfferActive(offer, '2026-11-30'), false);
  // Inclusive start date
  assert.equal(isOfferActive(offer, offer.startDate), true);
  // Mid-offer date
  assert.equal(isOfferActive(offer, '2026-12-12'), true);
  // Inclusive end date
  assert.equal(isOfferActive(offer, offer.endDate), true);
  // After end date
  assert.equal(isOfferActive(offer, '2027-01-01'), false);
  // Missing offer
  assert.equal(isOfferActive(null, '2026-12-12'), false);
});
