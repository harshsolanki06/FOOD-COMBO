/**
 * nlpParser.js — Client-side natural language query parser
 *
 * Converts free-form queries like:
 *   "best pizza under 300"        → { food: 'pizza', maxPrice: 300, intent: 'best' }
 *   "cheap biryani fast delivery" → { food: 'biryani', intent: 'cheap', speed: true }
 *   "top rated pasta"             → { food: 'pasta', intent: 'rated' }
 *
 * Returns a ParsedQuery object used to pre-populate filters and display
 * hint chips below the search bar.
 */

/** @typedef {{ food: string|null, maxPrice: number|null, intent: 'cheap'|'fast'|'best'|'rated'|null, speed: boolean, searchTerm: string }} ParsedQuery */

const PRICE_REGEX    = /(?:under|below|less\s+than|max|upto|up\s+to|<)\s*₹?\s*(\d+)/i;
const PRICE_REGEX2   = /₹?\s*(\d+)\s*(?:only|max|or\s+less)/i;

const CHEAP_WORDS    = /\b(cheap|cheapest|affordable|low\s*price|budget|inexpensive|value|save)\b/i;
const FAST_WORDS     = /\b(fast|quick|speedy|quick\s*delivery|fast\s*delivery|asap|urgent|30\s*min|express)\b/i;
const BEST_WORDS     = /\b(best|top|great|popular|recommended|must\s*try|famous)\b/i;
const RATED_WORDS    = /\b(rated|rating|highly\s*rated|top\s*rated|4\s*\+|4\s*star|five\s*star)\b/i;

/** Known food keywords — used to extract the main food term */
const FOOD_TERMS = [
  'pizza','biryani','burger','dosa','pasta','momos','rolls','sushi',
  'noodles','sandwich','shawarma','kebab','thali','idli','vada',
  'pav bhaji','chole bhature','butter chicken','paneer','tikka',
  'fried rice','manchurian','maggi','dal makhani','roti','paratha',
  'fish','prawns','chicken','mutton','cake','ice cream','dessert',
];

/**
 * Parse a raw search query into structured intent.
 * @param {string} raw
 * @returns {ParsedQuery}
 */
export function parseQuery(raw) {
  if (!raw || raw.trim().length < 2) {
    return { food: null, maxPrice: null, intent: null, speed: false, searchTerm: raw };
  }

  const q = raw.trim();

  // ── Price cap ────────────────────────────────────────────────
  let maxPrice = null;
  const priceMatch = PRICE_REGEX.exec(q) || PRICE_REGEX2.exec(q);
  if (priceMatch) maxPrice = parseInt(priceMatch[1], 10);

  // ── Intent ───────────────────────────────────────────────────
  let intent = null;
  if      (RATED_WORDS.test(q))  intent = 'rated';
  else if (BEST_WORDS.test(q))   intent = 'best';
  else if (CHEAP_WORDS.test(q))  intent = 'cheap';

  const speed = FAST_WORDS.test(q);
  if (speed && !intent) intent = 'fast';

  // ── Food term ────────────────────────────────────────────────
  let food = null;
  const lower = q.toLowerCase();

  // Try known food terms first (longest match wins)
  const sorted = [...FOOD_TERMS].sort((a, b) => b.length - a.length);
  for (const term of sorted) {
    if (lower.includes(term)) {
      food = term.replace(/\b\w/g, (c) => c.toUpperCase()); // Title Case
      break;
    }
  }

  // Remove NLP keywords from the query to get a clean search term
  let searchTerm = q
    .replace(PRICE_REGEX, '')
    .replace(PRICE_REGEX2, '')
    .replace(CHEAP_WORDS, '')
    .replace(FAST_WORDS, '')
    .replace(BEST_WORDS, '')
    .replace(RATED_WORDS, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Fall back to the full query if stripping left nothing
  if (!searchTerm) searchTerm = food || q;

  return { food, maxPrice, intent, speed, searchTerm };
}

/**
 * Build human-readable filter chips from a ParsedQuery.
 * @param {ParsedQuery} parsed
 * @returns {{ label: string, icon: string, key: string }[]}
 */
export function buildChips(parsed) {
  const chips = [];

  if (parsed.food) {
    chips.push({ label: parsed.food, icon: '🍽️', key: 'food' });
  }
  if (parsed.maxPrice) {
    chips.push({ label: `Under ₹${parsed.maxPrice}`, icon: '💰', key: 'price' });
  }
  if (parsed.intent === 'cheap') {
    chips.push({ label: 'Cheapest option', icon: '🏷️', key: 'intent' });
  } else if (parsed.intent === 'fast' || parsed.speed) {
    chips.push({ label: 'Fast delivery', icon: '⚡', key: 'speed' });
  } else if (parsed.intent === 'best') {
    chips.push({ label: 'Best deal', icon: '🏆', key: 'intent' });
  } else if (parsed.intent === 'rated') {
    chips.push({ label: 'Highly rated', icon: '⭐', key: 'intent' });
  }
  if (parsed.speed && parsed.intent !== 'fast') {
    chips.push({ label: 'Fast delivery', icon: '⚡', key: 'speed' });
  }

  return chips;
}
