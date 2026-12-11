const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could',
  'can', 'may', 'might', 'must', 'shall',
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'he', 'she', 'it', 'its', 'they', 'their',
  'this', 'that', 'these', 'those', 'there', 'here',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'from', 'by', 'about', 'as', 'into',
  'and', 'or', 'but', 'if', 'so', 'than', 'then', 'too', 'very',
  'what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how',
  'please', 'tell', 'give', 'know', 'want', 'need', 'get',
  // Common Hinglish filler particles (keep intent words like kitna, kitne, kaise, kab, kahan)
  'hai', 'hain', 'ho', 'hota', 'hoti', 'mein', 'me', 'ka', 'ki', 'ke', 'ko', 'se',
  'kya', 'ye', 'yeh', 'woh', 'aur', 'batao', 'bataiye', 'bhai', 'yaar', 'karo', 'kare',
]);

// Generic brand/product terms get lower weight so they do not drown out specific intent keywords
const GENERIC_DOMAIN_WORDS = new Set(['daily', 'brew', 'coffee', 'cold', 'bottle', 'bottles', 'product', 'products']);

const HINGLISH_SYNONYMS = {
  'kitne din': ['days', 'storage', 'shelf life', 'refrigerate', 'opened', 'expiry'],
  'kitna din': ['days', 'storage', 'shelf life', 'refrigerate', 'opened'],
  'chalega': ['days', 'storage', 'shelf life', 'opened', 'fridge'],
  'chalta': ['days', 'storage', 'shelf life', 'opened'],
  'tikega': ['days', 'storage', 'shelf life', 'opened'],
  'rakhe': ['store', 'storage', 'refrigerate', 'fridge'],
  'rakhna': ['store', 'storage', 'refrigerate', 'fridge'],
  'kitna': ['amount', 'mg', 'price', 'cost'],
  'kitni': ['amount', 'mg', 'price', 'cost'],
  'caffeine': ['caffeine', 'mg', '200 ml'],
  'kaise banaye': ['brew', 'brewing', 'home', 'ratio', 'coarse', 'steep'],
  'banaye': ['brew', 'brewing', 'home', 'ratio'],
  'banane': ['brew', 'brewing', 'home', 'ratio'],
  'kaise piye': ['serve', 'serving', 'ready to drink', 'ice', 'milk'],
  'piye': ['serve', 'serving', 'drink'],
  'peena': ['serve', 'serving', 'drink'],
  'pina': ['serve', 'serving', 'drink'],
  'doodh': ['milk', 'latte'],
  'baraf': ['ice'],
  'paani': ['water'],
  'daam': ['price', 'mrp'],
  'kimat': ['price', 'mrp'],
  'sasta': ['offer', 'discount', 'savings'],
  'chhoot': ['offer', 'discount'],
  'kab aayega': ['order', 'orders', 'delivery', 'shipping', 'status'],
  'kahan hai': ['order', 'orders', 'status', 'track'],
  'wapas': ['return', 'returns', 'refund'],
  'kharab': ['damaged', 'spoiled', 'refund', 'replace'],
  'toot': ['broken', 'damaged', 'replace'],
  'cheeni': ['sugar'],
  'meetha': ['sugar', 'sweetener'],
};

const DOMAIN_TERMS = new Set([
  'daily', 'brew', 'dailybrew', 'coffee', 'cold', 'coldbrew', 'espresso', 'arabica',
  'beans', 'ground', 'coarse', 'steep', 'roast', 'caffeine', 'mg', 'decaf',
  'hazelnut', 'classic', 'pack', 'bottle', 'bottles', '200ml', 'ml',
  'refrigerate', 'refrigerated', 'fridge', 'storage', 'store', 'shelf', 'expire', 'expiry',
  'ingredients', 'sugar', 'preservative', 'preservatives', 'vegan', 'dairy', 'gluten', 'allergy', 'allergen', 'nut',
  'serve', 'serving', 'dilute', 'milk', 'oat', 'ice', 'latte',
  'price', 'mrp', 'cost', 'offer', 'offers', 'discount', 'discounts', 'coupon', 'promo', 'code', 'brew10', 'subscribe', 'subscription',
  'order', 'orders', 'ship', 'shipping', 'delivery', 'cod', 'upi', 'payment', 'pincode', 'pin',
  'return', 'returns', 'refund', 'replace', 'replacement', 'damaged', 'leak', 'leaking', 'broken',
  'acid', 'acidity', 'bitter', 'cafe', 'outlet', 'shop', 'buy', 'drink', 'beverage',
  // Hinglish domain cues
  'chalega', 'chalta', 'tikega', 'rakhe', 'rakhna', 'banaye', 'banane', 'piye', 'peena', 'pina',
  'doodh', 'paani', 'daam', 'kimat', 'cheeni', 'wapas', 'kharab', 'kitne', 'kitna', 'kitni',
]);

/**
 * Normalize text to lowercase and clean punctuation while preserving useful alphanumeric terms.
 */
function normalizeText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9₹\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tokenize text into meaningful normalized tokens and expand simple Hinglish phrases/words.
 */
function tokenize(text) {
  const normalized = normalizeText(text);
  if (!normalized) {
    return [];
  }

  const expandedExtras = [];

  // Match multi-word Hinglish phrases first
  for (const [phrase, synonyms] of Object.entries(HINGLISH_SYNONYMS)) {
    if (phrase.includes(' ') && normalized.includes(phrase)) {
      expandedExtras.push(...synonyms);
    }
  }

  const rawTokens = normalized.split(' ').filter(Boolean);
  const tokens = [];

  for (const token of rawTokens) {
    // Also split hyphenated words (e.g. "200-ml" -> "200", "ml") while keeping original
    if (token.includes('-')) {
      for (const part of token.split('-')) {
        if (part && !STOP_WORDS.has(part)) {
          tokens.push(part);
        }
      }
    }

    if (!STOP_WORDS.has(token)) {
      tokens.push(token);
      if (HINGLISH_SYNONYMS[token]) {
        expandedExtras.push(...HINGLISH_SYNONYMS[token]);
      }
    }
  }

  // Deduplicate while preserving order
  return Array.from(new Set([...tokens, ...expandedExtras.flatMap((t) => normalizeText(t).split(' '))]))
    .filter((t) => t && !STOP_WORDS.has(t));
}

/**
 * Check whether a query appears related to Daily Brew / coffee / e-commerce support.
 */
function isDomainRelated(question) {
  const normalized = normalizeText(question);
  if (!normalized) {
    return false;
  }
  const rawTokens = normalized.split(' ').filter(Boolean);
  return rawTokens.some((token) => DOMAIN_TERMS.has(token)) ||
    normalized.includes('cold brew') ||
    normalized.includes('daily brew') ||
    normalized.includes('instant coffee');
}

/**
 * Score a single KB entry against normalized query and extracted query tokens.
 */
function scoreEntry(normalizedQuery, queryTokens, entry) {
  let score = 0;
  const matchedKeywords = [];

  const keywords = Array.isArray(entry.keywords) ? entry.keywords : [];
  const titleNorm = normalizeText(entry.title || '');
  const categoryNorm = normalizeText(entry.category || '');
  const contentNorm = normalizeText(entry.content || '');

  // 1. Keyword matches (exact phrase and token overlap)
  for (const kw of keywords) {
    const kwNorm = normalizeText(kw);
    if (!kwNorm) continue;

    if (kwNorm.includes(' ')) {
      if (normalizedQuery.includes(kwNorm)) {
        score += 4.0;
        matchedKeywords.push(kw);
      }
      continue;
    }

    const isGenericKw = GENERIC_DOMAIN_WORDS.has(kwNorm);
    const kwWeight = isGenericKw ? 0.3 : 3.0;
    if (queryTokens.includes(kwNorm)) {
      score += kwWeight;
      matchedKeywords.push(kw);
    } else if (
      !isGenericKw &&
      kwNorm.length >= 4 &&
      queryTokens.some(
        (qt) =>
          !GENERIC_DOMAIN_WORDS.has(qt) &&
          qt.length >= 4 &&
          (qt.startsWith(kwNorm) || kwNorm.startsWith(qt))
      )
    ) {
      score += kwWeight * 0.6;
      matchedKeywords.push(kw);
    }
  }

  // 2. Category and title matches (split hyphenated compounds cleanly)
  const categoryWords = categoryNorm ? categoryNorm.split(/[\s-]+/) : [];
  const titleWords = titleNorm ? titleNorm.split(/[\s-]+/) : [];
  const contentWords = contentNorm ? contentNorm.split(/[\s-]+/) : [];

  for (const token of queryTokens) {
    const tokenWeight = GENERIC_DOMAIN_WORDS.has(token) ? 0.2 : 1.0;

    if (categoryWords.includes(token)) {
      score += 2.0 * tokenWeight;
    }
    if (titleWords.includes(token)) {
      score += 1.8 * tokenWeight;
    }
    if (contentWords.includes(token)) {
      score += 0.8 * tokenWeight;
    }
  }

  return {
    entry,
    score: Number(score.toFixed(2)),
    matchedKeywords: Array.from(new Set(matchedKeywords)),
  };
}

/**
 * Retrieve the top 2-3 most relevant KB entries for a question.
 */
function retrieveTopEntries(question, kbEntries, options = {}) {
  const topK = options.topK || 3;
  const minScore = typeof options.minScore === 'number' ? options.minScore : 2.0;

  const normalizedQuery = normalizeText(question);
  const queryTokens = tokenize(question);

  if (queryTokens.length === 0) {
    return {
      normalizedQuery,
      queryTokens,
      topEntries: [],
      scoredEntries: [],
    };
  }

  const scoredEntries = kbEntries
    .map((entry) => scoreEntry(normalizedQuery, queryTokens, entry))
    .sort((a, b) => b.score - a.score);

  const topEntries = scoredEntries
    .filter((item) => item.score >= minScore)
    .slice(0, topK)
    .map((item) => item.entry);

  return {
    normalizedQuery,
    queryTokens,
    topEntries,
    scoredEntries,
  };
}

module.exports = {
  normalizeText,
  tokenize,
  isDomainRelated,
  scoreEntry,
  retrieveTopEntries,
};
