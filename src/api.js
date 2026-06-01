// ===== API Service Layer =====
// Centralized API calls with mock fallback for development
//
// In development, requests to /api are proxied by Vite to http://localhost:5000
// (see vite.config.js server.proxy). This avoids CORS issues entirely.

const API_BASE = '/api';

/**
 * Normalize API response to our internal card format.
 * API:      { item, restaurant, zomato: {price, rating, delivery_time}, swiggy: {...}, recommendation }
 * Internal: { id, restaurant, dish, image, isVeg, platforms: { zomato: {price, rating, time}, swiggy: {...} }, aiRecommendation }
 */
function normalizeResult(raw, index) {
  const zomato = raw.zomato || {};
  const swiggy = raw.swiggy || {};

  const zPrice = zomato.price ?? 0;
  const sPrice = swiggy.price ?? 0;
  const bestValue = zPrice <= sPrice ? 'zomato' : 'swiggy';

  return {
    id: raw.id || index + 1,
    restaurant: raw.restaurant || 'Unknown Restaurant',
    dish: raw.item || raw.dish || 'Food Item',
    image: raw.image || `/images/${(raw.item || 'food').toLowerCase().replace(/\s+/g, '-')}.png`,
    isVeg: raw.isVeg ?? false,
    bestValue,
    platforms: {
      zomato: {
        price: zPrice,
        rating: zomato.rating ?? 0,
        time: zomato.delivery_time ?? zomato.time ?? 0,
      },
      swiggy: {
        price: sPrice,
        rating: swiggy.rating ?? 0,
        time: swiggy.delivery_time ?? swiggy.time ?? 0,
      },
    },
    aiRecommendation:
      raw.recommendation ||
      raw.aiRecommendation ||
      `Compare prices: Zomato ₹${zPrice} vs Swiggy ₹${sPrice}.`,
  };
}

/**
 * Search food items via the backend API.
 * Endpoint: GET http://localhost:5000/api/food/search?query=<searchTerm>
 * (Proxied through Vite's dev server as /api/food/search?query=<searchTerm>)
 *
 * Falls back to local mock data if the API is unreachable.
 *
 * @param {string} query  - The search term entered by the user
 * @param {AbortSignal} [signal] - Optional AbortSignal for request cancellation
 * @returns {{ results: object[], source: 'api' | 'mock' }}
 */
export async function searchFood(query, signal) {
  // Build the endpoint matching the backend spec
  const url = `${API_BASE}/food/search?query=${encodeURIComponent(query)}`;

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal,
    });

    if (!res.ok) {
      throw new Error(`Server error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    // Handle both array and { results: [...] } shaped responses
    const results = Array.isArray(data)
      ? data
      : Array.isArray(data.results)
      ? data.results
      : [data];

    return {
      results: results.map(normalizeResult),
      source: 'api',
    };
  } catch (err) {
    // Do NOT fall back on intentional cancellation — let abort propagate
    if (err.name === 'AbortError') throw err;

    console.warn('[FoodCompare] API unavailable, falling back to mock data:', err.message);

    // Fallback: dynamic import of local mock data
    const { searchResults } = await import('./data.js');
    return {
      results: searchResults,
      source: 'mock',
    };
  }
}
