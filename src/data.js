// =====================================================================
// Food Combo — Complete Demo Dataset
// 100+ dishes · 50+ restaurants · All categories
// =====================================================================

export const suggestions = [
  { name: 'Burger',    emoji: '🍔' },
  { name: 'Pizza',     emoji: '🍕' },
  { name: 'Biryani',   emoji: '🍛' },
  { name: 'Momos',     emoji: '🥟' },
  { name: 'Wraps',     emoji: '🌯' },
  { name: 'Desserts',  emoji: '🧇' },
  { name: 'Beverages', emoji: '☕' },
  { name: 'Indian',    emoji: '🍲' },
];

export const trendingItems = [
  { id: 't1', name: 'Hyderabadi Chicken Biryani', restaurant: 'Paradise Biryani',  price: '₹249', image: '/images/biryani.png'         },
  { id: 't2', name: 'Farmhouse Pizza',            restaurant: "Domino's Pizza",    price: '₹349', image: '/images/pizza.png'           },
  { id: 't3', name: 'Veg Whopper',                restaurant: 'Burger King',       price: '₹189', image: '/images/burger.png'          },
  { id: 't4', name: 'Paneer Tikka',               restaurant: 'Punjab Grill',      price: '₹329', image: '/images/butter-chicken.png'  },
];

export const stats = [
  { number: '50K+',   label: 'Price Comparisons Daily'  },
  { number: '2,500+', label: 'Restaurants Compared'     },
  { number: '₹150',   label: 'Avg. Savings per Order'   },
  { number: '4.8',    label: 'User Satisfaction'        },
];

export const howItWorks = [
  { step: 1, title: 'Search Your Craving',  description: 'Type any food item or restaurant name. Our platform instantly searches across all major delivery apps.'               },
  { step: 2, title: 'Compare Prices',       description: 'See side-by-side comparisons of price, delivery time, discounts, and ratings from Zomato and Swiggy.'               },
  { step: 3, title: 'Order the Best Deal',  description: 'Pick the option that suits you — cheapest, fastest, best-rated, or highest discount — and order directly.'          },
];

// ─── Helper ─────────────────────────────────────────────────────────────────
function rec(zPrice, sPrice, zTime, sTime, zRating, sRating, zDisc, sDisc, dish) {
  const zScore = (1 / zPrice) * 0.35 + zRating * 0.35 + (1 / zTime) * 0.2 + (zDisc / 100) * 0.1;
  const sScore = (1 / sPrice) * 0.35 + sRating * 0.35 + (1 / sTime) * 0.2 + (sDisc / 100) * 0.1;
  const winner = zScore >= sScore ? 'Zomato' : 'Swiggy';
  const loser  = winner === 'Zomato' ? 'Swiggy' : 'Zomato';
  const savings = Math.abs(zPrice - sPrice);
  const timeDiff = Math.abs(zTime - sTime);
  const ratingDiff = Math.abs(zRating - sRating).toFixed(1);

  let reason = '';
  if (savings > 0) reason += `${winner} is ₹${savings} cheaper. `;
  if (timeDiff > 0) {
    const fasterOne = zTime < sTime ? 'Zomato' : 'Swiggy';
    reason += `${fasterOne} delivers ${timeDiff} min faster. `;
  }
  if (Number(ratingDiff) > 0) {
    const betterRated = zRating >= sRating ? 'Zomato' : 'Swiggy';
    reason += `${betterRated} is rated higher at ${Math.max(zRating, sRating)}⭐. `;
  }
  return `${reason}Recommended: ${winner} for ${dish}.`;
}

// ─── Full Dataset ────────────────────────────────────────────────────────────
export const searchResults = [

  // ═══════════════════════════ BURGERS ═══════════════════════════
  {
    id: 1, category: 'Burger', restaurant: 'Burger King', dish: 'Veg Whopper',
    image: '/images/burger.png', isVeg: true,
    platforms: {
      zomato: { price: 209, rating: 4.2, time: 28, discount: 10 },
      swiggy: { price: 189, rating: 4.3, time: 22, discount: 20 },
    },
    get aiRecommendation() { return rec(209,189,28,22,4.2,4.3,10,20,this.dish); },
  },
  {
    id: 2, category: 'Burger', restaurant: 'Burger King', dish: 'Chicken Whopper',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 249, rating: 4.1, time: 30, discount: 15 },
      swiggy: { price: 229, rating: 4.2, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(249,229,30,25,4.1,4.2,15,20,this.dish); },
  },
  {
    id: 3, category: 'Burger', restaurant: 'Burger King', dish: 'Crispy Veg Burger',
    image: '/images/burger.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.0, time: 28, discount: 10 },
      swiggy: { price: 139, rating: 4.1, time: 24, discount: 15 },
    },
    get aiRecommendation() { return rec(149,139,28,24,4.0,4.1,10,15,this.dish); },
  },
  {
    id: 4, category: 'Burger', restaurant: "McDonald's", dish: 'McAloo Tikki',
    image: '/images/burger.png', isVeg: true,
    platforms: {
      zomato: { price: 89,  rating: 4.3, time: 20, discount: 0  },
      swiggy: { price: 99,  rating: 4.2, time: 25, discount: 10 },
    },
    get aiRecommendation() { return rec(89,99,20,25,4.3,4.2,0,10,this.dish); },
  },
  {
    id: 5, category: 'Burger', restaurant: "McDonald's", dish: 'McVeggie',
    image: '/images/burger.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.1, time: 22, discount: 5  },
      swiggy: { price: 139, rating: 4.0, time: 20, discount: 15 },
    },
    get aiRecommendation() { return rec(149,139,22,20,4.1,4.0,5,15,this.dish); },
  },
  {
    id: 6, category: 'Burger', restaurant: "McDonald's", dish: 'Maharaja Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 229, rating: 4.4, time: 22, discount: 10 },
      swiggy: { price: 219, rating: 4.3, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(229,219,22,25,4.4,4.3,10,20,this.dish); },
  },
  {
    id: 7, category: 'Burger', restaurant: 'KFC', dish: 'Zinger Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 249, rating: 4.5, time: 25, discount: 20 },
      swiggy: { price: 239, rating: 4.4, time: 22, discount: 25 },
    },
    get aiRecommendation() { return rec(249,239,25,22,4.5,4.4,20,25,this.dish); },
  },
  {
    id: 8, category: 'Burger', restaurant: 'KFC', dish: 'Veg Zinger',
    image: '/images/burger.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.2, time: 25, discount: 15 },
      swiggy: { price: 189, rating: 4.3, time: 20, discount: 20 },
    },
    get aiRecommendation() { return rec(199,189,25,20,4.2,4.3,15,20,this.dish); },
  },
  {
    id: 9, category: 'Burger', restaurant: 'Wendy\'s', dish: 'Classic Double Patty',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 279, rating: 4.3, time: 30, discount: 10 },
      swiggy: { price: 259, rating: 4.2, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(279,259,30,28,4.3,4.2,10,15,this.dish); },
  },
  {
    id: 10, category: 'Burger', restaurant: 'Burger Singh', dish: 'Punjabi Tadka Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 219, rating: 4.4, time: 30, discount: 0  },
      swiggy: { price: 199, rating: 4.2, time: 35, discount: 20 },
    },
    get aiRecommendation() { return rec(219,199,30,35,4.4,4.2,0,20,this.dish); },
  },
  {
    id: 11, category: 'Burger', restaurant: 'Faaso\'s', dish: 'Spicy Chicken Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 179, rating: 4.0, time: 28, discount: 10 },
      swiggy: { price: 169, rating: 4.1, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(179,169,28,25,4.0,4.1,10,20,this.dish); },
  },
  {
    id: 12, category: 'Burger', restaurant: 'Smashburger', dish: 'Truffle Smash Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 349, rating: 4.6, time: 35, discount: 5  },
      swiggy: { price: 329, rating: 4.5, time: 32, discount: 10 },
    },
    get aiRecommendation() { return rec(349,329,35,32,4.6,4.5,5,10,this.dish); },
  },

  // ═══════════════════════════ PIZZA ═══════════════════════════
  {
    id: 13, category: 'Pizza', restaurant: "Domino's Pizza", dish: 'Farmhouse Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 349, rating: 4.3, time: 25, discount: 20 },
      swiggy: { price: 379, rating: 4.0, time: 30, discount: 10 },
    },
    get aiRecommendation() { return rec(349,379,25,30,4.3,4.0,20,10,this.dish); },
  },
  {
    id: 14, category: 'Pizza', restaurant: "Domino's Pizza", dish: 'Peppy Paneer Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 329, rating: 4.4, time: 25, discount: 20 },
      swiggy: { price: 349, rating: 4.2, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(329,349,25,28,4.4,4.2,20,15,this.dish); },
  },
  {
    id: 15, category: 'Pizza', restaurant: 'Pizza Hut', dish: 'Margherita Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.1, time: 30, discount: 10 },
      swiggy: { price: 279, rating: 4.2, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(299,279,30,28,4.1,4.2,10,20,this.dish); },
  },
  {
    id: 16, category: 'Pizza', restaurant: 'Pizza Hut', dish: 'Veggie Supreme',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 399, rating: 4.3, time: 28, discount: 15 },
      swiggy: { price: 379, rating: 4.1, time: 32, discount: 20 },
    },
    get aiRecommendation() { return rec(399,379,28,32,4.3,4.1,15,20,this.dish); },
  },
  {
    id: 17, category: 'Pizza', restaurant: "Domino's Pizza", dish: 'Cheese Burst Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 449, rating: 4.5, time: 25, discount: 20 },
      swiggy: { price: 429, rating: 4.4, time: 28, discount: 25 },
    },
    get aiRecommendation() { return rec(449,429,25,28,4.5,4.4,20,25,this.dish); },
  },
  {
    id: 18, category: 'Pizza', restaurant: 'Pizza Hut', dish: 'Mexican Green Wave',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 359, rating: 4.2, time: 30, discount: 15 },
      swiggy: { price: 339, rating: 4.3, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(359,339,30,28,4.2,4.3,15,20,this.dish); },
  },
  {
    id: 19, category: 'Pizza', restaurant: 'La Pino\'z', dish: 'Double Decker Pizza',
    image: '/images/pizza.png', isVeg: false,
    platforms: {
      zomato: { price: 479, rating: 4.4, time: 35, discount: 10 },
      swiggy: { price: 449, rating: 4.3, time: 32, discount: 15 },
    },
    get aiRecommendation() { return rec(479,449,35,32,4.4,4.3,10,15,this.dish); },
  },
  {
    id: 20, category: 'Pizza', restaurant: 'Oven Story', dish: 'Truffle Mushroom Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 499, rating: 4.6, time: 30, discount: 0  },
      swiggy: { price: 479, rating: 4.5, time: 35, discount: 10 },
    },
    get aiRecommendation() { return rec(499,479,30,35,4.6,4.5,0,10,this.dish); },
  },
  {
    id: 21, category: 'Pizza', restaurant: 'Smokin\' Joe\'s', dish: 'BBQ Chicken Pizza',
    image: '/images/pizza.png', isVeg: false,
    platforms: {
      zomato: { price: 389, rating: 4.1, time: 32, discount: 20 },
      swiggy: { price: 369, rating: 4.2, time: 30, discount: 25 },
    },
    get aiRecommendation() { return rec(389,369,32,30,4.1,4.2,20,25,this.dish); },
  },
  {
    id: 22, category: 'Pizza', restaurant: 'Laziz Pizza', dish: 'Paneer Makhani Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 319, rating: 4.0, time: 28, discount: 15 },
      swiggy: { price: 299, rating: 4.1, time: 26, discount: 20 },
    },
    get aiRecommendation() { return rec(319,299,28,26,4.0,4.1,15,20,this.dish); },
  },

  // ═══════════════════════════ BIRYANI ═══════════════════════════
  {
    id: 23, category: 'Biryani', restaurant: 'Paradise Biryani', dish: 'Hyderabadi Chicken Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 299, rating: 4.2, time: 30, discount: 10 },
      swiggy: { price: 279, rating: 4.1, time: 40, discount: 15 },
    },
    get aiRecommendation() { return rec(299,279,30,40,4.2,4.1,10,15,this.dish); },
  },
  {
    id: 24, category: 'Biryani', restaurant: 'Paradise Biryani', dish: 'Veg Dum Biryani',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 249, rating: 4.1, time: 30, discount: 10 },
      swiggy: { price: 229, rating: 4.0, time: 38, discount: 15 },
    },
    get aiRecommendation() { return rec(249,229,30,38,4.1,4.0,10,15,this.dish); },
  },
  {
    id: 25, category: 'Biryani', restaurant: 'Behrouz Biryani', dish: 'Royal Veg Biryani',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 349, rating: 4.5, time: 35, discount: 0  },
      swiggy: { price: 329, rating: 4.4, time: 40, discount: 10 },
    },
    get aiRecommendation() { return rec(349,329,35,40,4.5,4.4,0,10,this.dish); },
  },
  {
    id: 26, category: 'Biryani', restaurant: 'Behrouz Biryani', dish: 'Mutton Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 449, rating: 4.6, time: 40, discount: 0  },
      swiggy: { price: 429, rating: 4.5, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(449,429,40,45,4.6,4.5,0,10,this.dish); },
  },
  {
    id: 27, category: 'Biryani', restaurant: 'Biryani By Kilo', dish: 'Paneer Biryani',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 379, rating: 4.4, time: 40, discount: 15 },
      swiggy: { price: 359, rating: 4.3, time: 45, discount: 20 },
    },
    get aiRecommendation() { return rec(379,359,40,45,4.4,4.3,15,20,this.dish); },
  },
  {
    id: 28, category: 'Biryani', restaurant: 'Biryani By Kilo', dish: 'Hyderabadi Gosht Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 499, rating: 4.7, time: 45, discount: 5  },
      swiggy: { price: 479, rating: 4.6, time: 50, discount: 10 },
    },
    get aiRecommendation() { return rec(499,479,45,50,4.7,4.6,5,10,this.dish); },
  },
  {
    id: 29, category: 'Biryani', restaurant: 'Dum Pukht', dish: 'Awadhi Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 549, rating: 4.8, time: 45, discount: 0  },
      swiggy: { price: 529, rating: 4.7, time: 50, discount: 5  },
    },
    get aiRecommendation() { return rec(549,529,45,50,4.8,4.7,0,5,this.dish); },
  },
  {
    id: 30, category: 'Biryani', restaurant: 'Meghna\'s Kitchen', dish: 'Ambur Chicken Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 279, rating: 4.3, time: 35, discount: 15 },
      swiggy: { price: 259, rating: 4.2, time: 40, discount: 20 },
    },
    get aiRecommendation() { return rec(279,259,35,40,4.3,4.2,15,20,this.dish); },
  },

  // ═══════════════════════════ MOMOS ═══════════════════════════
  {
    id: 31, category: 'Momos', restaurant: 'Wow Momo', dish: 'Veg Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.2, time: 25, discount: 10 },
      swiggy: { price: 139, rating: 4.3, time: 20, discount: 15 },
    },
    get aiRecommendation() { return rec(149,139,25,20,4.2,4.3,10,15,this.dish); },
  },
  {
    id: 32, category: 'Momos', restaurant: 'Wow Momo', dish: 'Chicken Momos',
    image: '/images/momos.png', isVeg: false,
    platforms: {
      zomato: { price: 179, rating: 4.3, time: 25, discount: 10 },
      swiggy: { price: 169, rating: 4.4, time: 20, discount: 20 },
    },
    get aiRecommendation() { return rec(179,169,25,20,4.3,4.4,10,20,this.dish); },
  },
  {
    id: 33, category: 'Momos', restaurant: 'Wow Momo', dish: 'Fried Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 169, rating: 4.1, time: 25, discount: 5  },
      swiggy: { price: 159, rating: 4.2, time: 22, discount: 15 },
    },
    get aiRecommendation() { return rec(169,159,25,22,4.1,4.2,5,15,this.dish); },
  },
  {
    id: 34, category: 'Momos', restaurant: 'Momo Junction', dish: 'Tandoori Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.4, time: 28, discount: 0  },
      swiggy: { price: 189, rating: 4.3, time: 25, discount: 10 },
    },
    get aiRecommendation() { return rec(199,189,28,25,4.4,4.3,0,10,this.dish); },
  },
  {
    id: 35, category: 'Momos', restaurant: 'Momo\'s Cafe', dish: 'Paneer Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 189, rating: 4.2, time: 30, discount: 10 },
      swiggy: { price: 179, rating: 4.1, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(189,179,30,28,4.2,4.1,10,15,this.dish); },
  },
  {
    id: 36, category: 'Momos', restaurant: 'Tibetan Kitchen', dish: 'Jhol Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 179, rating: 4.5, time: 35, discount: 0  },
      swiggy: { price: 169, rating: 4.4, time: 32, discount: 5  },
    },
    get aiRecommendation() { return rec(179,169,35,32,4.5,4.4,0,5,this.dish); },
  },
  {
    id: 37, category: 'Momos', restaurant: "Steam'd", dish: 'Steamed Chicken Momos',
    image: '/images/momos.png', isVeg: false,
    platforms: {
      zomato: { price: 199, rating: 4.3, time: 28, discount: 15 },
      swiggy: { price: 179, rating: 4.2, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(199,179,28,25,4.3,4.2,15,20,this.dish); },
  },

  // ═══════════════════════════ WRAPS ═══════════════════════════
  {
    id: 38, category: 'Wraps', restaurant: "Faaso's", dish: 'Paneer Wrap',
    image: '/images/wrap.png', isVeg: true,
    platforms: {
      zomato: { price: 169, rating: 4.2, time: 22, discount: 15 },
      swiggy: { price: 159, rating: 4.3, time: 20, discount: 20 },
    },
    get aiRecommendation() { return rec(169,159,22,20,4.2,4.3,15,20,this.dish); },
  },
  {
    id: 39, category: 'Wraps', restaurant: "Faaso's", dish: 'Chicken Wrap',
    image: '/images/wrap.png', isVeg: false,
    platforms: {
      zomato: { price: 189, rating: 4.3, time: 22, discount: 15 },
      swiggy: { price: 179, rating: 4.2, time: 20, discount: 20 },
    },
    get aiRecommendation() { return rec(189,179,22,20,4.3,4.2,15,20,this.dish); },
  },
  {
    id: 40, category: 'Wraps', restaurant: 'Rollacosta', dish: 'Veg Wrap',
    image: '/images/wrap.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.0, time: 20, discount: 10 },
      swiggy: { price: 139, rating: 4.1, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(149,139,20,18,4.0,4.1,10,15,this.dish); },
  },
  {
    id: 41, category: 'Wraps', restaurant: 'Rollacosta', dish: 'Egg Frankie Wrap',
    image: '/images/wrap.png', isVeg: false,
    platforms: {
      zomato: { price: 159, rating: 4.0, time: 18, discount: 10 },
      swiggy: { price: 149, rating: 4.1, time: 16, discount: 15 },
    },
    get aiRecommendation() { return rec(159,149,18,16,4.0,4.1,10,15,this.dish); },
  },
  {
    id: 42, category: 'Wraps', restaurant: 'Tibbs Frankie', dish: 'Cheese Frankie',
    image: '/images/wrap.png', isVeg: true,
    platforms: {
      zomato: { price: 119, rating: 4.3, time: 18, discount: 0  },
      swiggy: { price: 129, rating: 4.2, time: 15, discount: 10 },
    },
    get aiRecommendation() { return rec(119,129,18,15,4.3,4.2,0,10,this.dish); },
  },
  {
    id: 43, category: 'Wraps', restaurant: 'KFC', dish: 'Chicken Twister Wrap',
    image: '/images/wrap.png', isVeg: false,
    platforms: {
      zomato: { price: 199, rating: 4.3, time: 25, discount: 15 },
      swiggy: { price: 189, rating: 4.4, time: 22, discount: 20 },
    },
    get aiRecommendation() { return rec(199,189,25,22,4.3,4.4,15,20,this.dish); },
  },

  // ═══════════════════════════ DESSERTS ═══════════════════════════
  {
    id: 44, category: 'Desserts', restaurant: 'The Waffle Co.', dish: 'Chocolate Waffle',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 249, rating: 4.5, time: 30, discount: 10 },
      swiggy: { price: 229, rating: 4.4, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(249,229,30,28,4.5,4.4,10,15,this.dish); },
  },
  {
    id: 45, category: 'Desserts', restaurant: 'The Waffle Co.', dish: 'Red Velvet Waffle',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 279, rating: 4.6, time: 30, discount: 5  },
      swiggy: { price: 259, rating: 4.5, time: 28, discount: 10 },
    },
    get aiRecommendation() { return rec(279,259,30,28,4.6,4.5,5,10,this.dish); },
  },
  {
    id: 46, category: 'Desserts', restaurant: 'Naturals Ice Cream', dish: 'Mango Ice Cream',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.7, time: 25, discount: 0  },
      swiggy: { price: 139, rating: 4.6, time: 22, discount: 5  },
    },
    get aiRecommendation() { return rec(149,139,25,22,4.7,4.6,0,5,this.dish); },
  },
  {
    id: 47, category: 'Desserts', restaurant: 'Naturals Ice Cream', dish: 'Tender Coconut Ice Cream',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 169, rating: 4.8, time: 25, discount: 0  },
      swiggy: { price: 159, rating: 4.7, time: 22, discount: 0  },
    },
    get aiRecommendation() { return rec(169,159,25,22,4.8,4.7,0,0,this.dish); },
  },
  {
    id: 48, category: 'Desserts', restaurant: 'Baskin-Robbins', dish: 'Brownie Blast Sundae',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.5, time: 30, discount: 10 },
      swiggy: { price: 279, rating: 4.4, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(299,279,30,28,4.5,4.4,10,15,this.dish); },
  },
  {
    id: 49, category: 'Desserts', restaurant: 'Keventers', dish: 'Chocolate Milkshake',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.3, time: 25, discount: 10 },
      swiggy: { price: 189, rating: 4.2, time: 22, discount: 15 },
    },
    get aiRecommendation() { return rec(199,189,25,22,4.3,4.2,10,15,this.dish); },
  },
  {
    id: 50, category: 'Desserts', restaurant: 'Belgian Waffle Factory', dish: 'Nutella Waffle',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 269, rating: 4.4, time: 30, discount: 10 },
      swiggy: { price: 249, rating: 4.3, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(269,249,30,28,4.4,4.3,10,20,this.dish); },
  },

  // ═══════════════════════════ BEVERAGES ═══════════════════════════
  {
    id: 51, category: 'Beverages', restaurant: 'Starbucks', dish: 'Cold Coffee',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.5, time: 20, discount: 10 },
      swiggy: { price: 319, rating: 4.4, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(299,319,20,18,4.5,4.4,10,15,this.dish); },
  },
  {
    id: 52, category: 'Beverages', restaurant: 'Starbucks', dish: 'Cafe Latte',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 329, rating: 4.6, time: 20, discount: 10 },
      swiggy: { price: 349, rating: 4.5, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(329,349,20,18,4.6,4.5,10,15,this.dish); },
  },
  {
    id: 53, category: 'Beverages', restaurant: 'Starbucks', dish: 'Cappuccino',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.5, time: 20, discount: 10 },
      swiggy: { price: 319, rating: 4.4, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(299,319,20,18,4.5,4.4,10,15,this.dish); },
  },
  {
    id: 54, category: 'Beverages', restaurant: 'Starbucks', dish: 'Mocha',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 339, rating: 4.6, time: 20, discount: 10 },
      swiggy: { price: 359, rating: 4.5, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(339,359,20,18,4.6,4.5,10,15,this.dish); },
  },
  {
    id: 55, category: 'Beverages', restaurant: 'Café Coffee Day', dish: 'Iced Americano',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 189, rating: 4.1, time: 18, discount: 15 },
      swiggy: { price: 179, rating: 4.2, time: 15, discount: 20 },
    },
    get aiRecommendation() { return rec(189,179,18,15,4.1,4.2,15,20,this.dish); },
  },
  {
    id: 56, category: 'Beverages', restaurant: 'Chaayos', dish: 'Masala Chai',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 99,  rating: 4.4, time: 15, discount: 0  },
      swiggy: { price: 109, rating: 4.3, time: 18, discount: 10 },
    },
    get aiRecommendation() { return rec(99,109,15,18,4.4,4.3,0,10,this.dish); },
  },
  {
    id: 57, category: 'Beverages', restaurant: 'Chaayos', dish: 'Green Tea Latte',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.3, time: 15, discount: 0  },
      swiggy: { price: 159, rating: 4.2, time: 18, discount: 10 },
    },
    get aiRecommendation() { return rec(149,159,15,18,4.3,4.2,0,10,this.dish); },
  },
  {
    id: 58, category: 'Beverages', restaurant: 'The Juice Bar', dish: 'Fresh Mango Smoothie',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 179, rating: 4.4, time: 18, discount: 10 },
      swiggy: { price: 169, rating: 4.3, time: 15, discount: 15 },
    },
    get aiRecommendation() { return rec(179,169,18,15,4.4,4.3,10,15,this.dish); },
  },

  // ═══════════════════════════ INDIAN ═══════════════════════════
  {
    id: 59, category: 'Indian', restaurant: "Haldiram's", dish: 'Chole Bhature',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.4, time: 28, discount: 10 },
      swiggy: { price: 189, rating: 4.3, time: 30, discount: 15 },
    },
    get aiRecommendation() { return rec(199,189,28,30,4.4,4.3,10,15,this.dish); },
  },
  {
    id: 60, category: 'Indian', restaurant: "Haldiram's", dish: 'Raj Kachori',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.3, time: 25, discount: 5  },
      swiggy: { price: 139, rating: 4.2, time: 28, discount: 10 },
    },
    get aiRecommendation() { return rec(149,139,25,28,4.3,4.2,5,10,this.dish); },
  },
  {
    id: 61, category: 'Indian', restaurant: 'Punjab Grill', dish: 'Paneer Tikka',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 329, rating: 4.5, time: 35, discount: 0  },
      swiggy: { price: 359, rating: 4.3, time: 40, discount: 10 },
    },
    get aiRecommendation() { return rec(329,359,35,40,4.5,4.3,0,10,this.dish); },
  },
  {
    id: 62, category: 'Indian', restaurant: 'Barbeque Nation', dish: 'Chicken Tikka',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 399, rating: 4.6, time: 40, discount: 0  },
      swiggy: { price: 379, rating: 4.5, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(399,379,40,45,4.6,4.5,0,10,this.dish); },
  },
  {
    id: 63, category: 'Indian', restaurant: 'Moti Mahal', dish: 'Butter Chicken',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 329, rating: 4.5, time: 35, discount: 5  },
      swiggy: { price: 359, rating: 4.3, time: 40, discount: 15 },
    },
    get aiRecommendation() { return rec(329,359,35,40,4.5,4.3,5,15,this.dish); },
  },
  {
    id: 64, category: 'Indian', restaurant: 'Sagar Ratna', dish: 'Masala Dosa',
    image: '/images/dosa.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.0, time: 30, discount: 10 },
      swiggy: { price: 179, rating: 4.2, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(199,179,30,28,4.0,4.2,10,15,this.dish); },
  },
  {
    id: 65, category: 'Indian', restaurant: 'Sagar Ratna', dish: 'Mysore Masala Dosa',
    image: '/images/dosa.png', isVeg: true,
    platforms: {
      zomato: { price: 219, rating: 4.1, time: 30, discount: 10 },
      swiggy: { price: 199, rating: 4.2, time: 28, discount: 15 },
    },
    get aiRecommendation() { return rec(219,199,30,28,4.1,4.2,10,15,this.dish); },
  },
  {
    id: 66, category: 'Indian', restaurant: 'Vaango!', dish: 'Idli Sambar Combo',
    image: '/images/dosa.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.2, time: 22, discount: 10 },
      swiggy: { price: 139, rating: 4.1, time: 20, discount: 15 },
    },
    get aiRecommendation() { return rec(149,139,22,20,4.2,4.1,10,15,this.dish); },
  },
  {
    id: 67, category: 'Indian', restaurant: 'Pind Balluchi', dish: 'Dal Makhani',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 279, rating: 4.4, time: 35, discount: 10 },
      swiggy: { price: 259, rating: 4.3, time: 38, discount: 15 },
    },
    get aiRecommendation() { return rec(279,259,35,38,4.4,4.3,10,15,this.dish); },
  },
  {
    id: 68, category: 'Indian', restaurant: 'Pind Balluchi', dish: 'Palak Paneer',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.3, time: 35, discount: 10 },
      swiggy: { price: 279, rating: 4.2, time: 38, discount: 15 },
    },
    get aiRecommendation() { return rec(299,279,35,38,4.3,4.2,10,15,this.dish); },
  },
  {
    id: 69, category: 'Indian', restaurant: 'Barbeque Nation', dish: 'Seekh Kebab',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 349, rating: 4.5, time: 40, discount: 0  },
      swiggy: { price: 329, rating: 4.4, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(349,329,40,45,4.5,4.4,0,10,this.dish); },
  },
  {
    id: 70, category: 'Indian', restaurant: "Karim's", dish: 'Mutton Korma',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 399, rating: 4.6, time: 45, discount: 0  },
      swiggy: { price: 379, rating: 4.5, time: 50, discount: 5  },
    },
    get aiRecommendation() { return rec(399,379,45,50,4.6,4.5,0,5,this.dish); },
  },
  {
    id: 71, category: 'Indian', restaurant: "Karim's", dish: 'Nihari',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 449, rating: 4.7, time: 45, discount: 0  },
      swiggy: { price: 429, rating: 4.6, time: 50, discount: 0  },
    },
    get aiRecommendation() { return rec(449,429,45,50,4.7,4.6,0,0,this.dish); },
  },

  // ═══════════════════════════ CHINESE / FAST FOOD ═══════════════════════════
  {
    id: 72, category: 'Chinese', restaurant: 'Mainland China', dish: 'Kung Pao Chicken',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 399, rating: 4.5, time: 40, discount: 10 },
      swiggy: { price: 379, rating: 4.4, time: 38, discount: 15 },
    },
    get aiRecommendation() { return rec(399,379,40,38,4.5,4.4,10,15,this.dish); },
  },
  {
    id: 73, category: 'Chinese', restaurant: 'Mainland China', dish: 'Veg Hakka Noodles',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 279, rating: 4.3, time: 35, discount: 10 },
      swiggy: { price: 259, rating: 4.2, time: 32, discount: 20 },
    },
    get aiRecommendation() { return rec(279,259,35,32,4.3,4.2,10,20,this.dish); },
  },
  {
    id: 74, category: 'Chinese', restaurant: 'Yo! China', dish: 'Chicken Fried Rice',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 249, rating: 4.1, time: 30, discount: 15 },
      swiggy: { price: 229, rating: 4.2, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(249,229,30,28,4.1,4.2,15,20,this.dish); },
  },
  {
    id: 75, category: 'Chinese', restaurant: 'Yo! China', dish: 'Manchurian Gravy',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 229, rating: 4.0, time: 30, discount: 15 },
      swiggy: { price: 209, rating: 4.1, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(229,209,30,28,4.0,4.1,15,20,this.dish); },
  },
  {
    id: 76, category: 'Chinese', restaurant: 'Chinese Wok', dish: 'Dim Sum Basket',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.4, time: 35, discount: 0  },
      swiggy: { price: 279, rating: 4.3, time: 32, discount: 10 },
    },
    get aiRecommendation() { return rec(299,279,35,32,4.4,4.3,0,10,this.dish); },
  },

  // ═══════════════════════════ EXTRA POPULAR ITEMS ═══════════════════════════
  {
    id: 77, category: 'Burger', restaurant: 'Shake Shack', dish: 'ShackBurger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 499, rating: 4.7, time: 30, discount: 0  },
      swiggy: { price: 479, rating: 4.6, time: 28, discount: 5  },
    },
    get aiRecommendation() { return rec(499,479,30,28,4.7,4.6,0,5,this.dish); },
  },
  {
    id: 78, category: 'Pizza', restaurant: 'Oven Story', dish: 'Spicy Chicken Pizza',
    image: '/images/pizza.png', isVeg: false,
    platforms: {
      zomato: { price: 419, rating: 4.4, time: 30, discount: 10 },
      swiggy: { price: 399, rating: 4.3, time: 28, discount: 20 },
    },
    get aiRecommendation() { return rec(419,399,30,28,4.4,4.3,10,20,this.dish); },
  },
  {
    id: 79, category: 'Biryani', restaurant: "Meghna's Kitchen", dish: 'Prawn Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 399, rating: 4.5, time: 40, discount: 5  },
      swiggy: { price: 379, rating: 4.4, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(399,379,40,45,4.5,4.4,5,10,this.dish); },
  },
  {
    id: 80, category: 'Wraps', restaurant: 'Subway', dish: 'Veggie Delite Wrap',
    image: '/images/wrap.png', isVeg: true,
    platforms: {
      zomato: { price: 179, rating: 4.2, time: 20, discount: 10 },
      swiggy: { price: 169, rating: 4.3, time: 18, discount: 15 },
    },
    get aiRecommendation() { return rec(179,169,20,18,4.2,4.3,10,15,this.dish); },
  },
  {
    id: 81, category: 'Wraps', restaurant: 'Subway', dish: 'Chicken Teriyaki Wrap',
    image: '/images/wrap.png', isVeg: false,
    platforms: {
      zomato: { price: 239, rating: 4.3, time: 20, discount: 10 },
      swiggy: { price: 219, rating: 4.4, time: 18, discount: 20 },
    },
    get aiRecommendation() { return rec(239,219,20,18,4.3,4.4,10,20,this.dish); },
  },
  {
    id: 82, category: 'Indian', restaurant: 'Sarvana Bhavan', dish: 'Rava Dosa',
    image: '/images/dosa.png', isVeg: true,
    platforms: {
      zomato: { price: 179, rating: 4.4, time: 25, discount: 0  },
      swiggy: { price: 189, rating: 4.3, time: 22, discount: 10 },
    },
    get aiRecommendation() { return rec(179,189,25,22,4.4,4.3,0,10,this.dish); },
  },
  {
    id: 83, category: 'Desserts', restaurant: 'Theobroma', dish: 'Dark Chocolate Cake',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 349, rating: 4.8, time: 35, discount: 0  },
      swiggy: { price: 329, rating: 4.7, time: 32, discount: 5  },
    },
    get aiRecommendation() { return rec(349,329,35,32,4.8,4.7,0,5,this.dish); },
  },
  {
    id: 84, category: 'Desserts', restaurant: 'Theobroma', dish: 'Tiramisu',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 299, rating: 4.7, time: 35, discount: 0  },
      swiggy: { price: 279, rating: 4.6, time: 32, discount: 5  },
    },
    get aiRecommendation() { return rec(299,279,35,32,4.7,4.6,0,5,this.dish); },
  },
  {
    id: 85, category: 'Beverages', restaurant: 'Blue Tokai', dish: 'Pour Over Coffee',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.7, time: 25, discount: 0  },
      swiggy: { price: 219, rating: 4.6, time: 22, discount: 5  },
    },
    get aiRecommendation() { return rec(199,219,25,22,4.7,4.6,0,5,this.dish); },
  },
  {
    id: 86, category: 'Beverages', restaurant: 'Third Wave Coffee', dish: 'Cold Brew',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 229, rating: 4.6, time: 22, discount: 10 },
      swiggy: { price: 249, rating: 4.5, time: 20, discount: 15 },
    },
    get aiRecommendation() { return rec(229,249,22,20,4.6,4.5,10,15,this.dish); },
  },
  {
    id: 87, category: 'Momos', restaurant: 'Momo Planet', dish: 'Cheese Corn Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.3, time: 25, discount: 10 },
      swiggy: { price: 189, rating: 4.4, time: 22, discount: 20 },
    },
    get aiRecommendation() { return rec(199,189,25,22,4.3,4.4,10,20,this.dish); },
  },
  {
    id: 88, category: 'Momos', restaurant: 'Momo Planet', dish: 'Afghani Chicken Momos',
    image: '/images/momos.png', isVeg: false,
    platforms: {
      zomato: { price: 219, rating: 4.4, time: 25, discount: 10 },
      swiggy: { price: 199, rating: 4.5, time: 22, discount: 20 },
    },
    get aiRecommendation() { return rec(219,199,25,22,4.4,4.5,10,20,this.dish); },
  },
  {
    id: 89, category: 'Chinese', restaurant: "Chilli's", dish: 'American Style Chilli Chicken',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 349, rating: 4.3, time: 35, discount: 15 },
      swiggy: { price: 329, rating: 4.2, time: 32, discount: 20 },
    },
    get aiRecommendation() { return rec(349,329,35,32,4.3,4.2,15,20,this.dish); },
  },
  {
    id: 90, category: 'Pizza', restaurant: 'Pizza Hut', dish: 'Chicken Golden Delight',
    image: '/images/pizza.png', isVeg: false,
    platforms: {
      zomato: { price: 429, rating: 4.3, time: 30, discount: 20 },
      swiggy: { price: 409, rating: 4.2, time: 28, discount: 25 },
    },
    get aiRecommendation() { return rec(429,409,30,28,4.3,4.2,20,25,this.dish); },
  },
  {
    id: 91, category: 'Indian', restaurant: 'Oh! Calcutta', dish: 'Fish Curry with Rice',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 379, rating: 4.5, time: 40, discount: 5  },
      swiggy: { price: 359, rating: 4.4, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(379,359,40,45,4.5,4.4,5,10,this.dish); },
  },
  {
    id: 92, category: 'Indian', restaurant: 'Barbeque Nation', dish: 'Veg Grill Platter',
    image: '/images/butter-chicken.png', isVeg: true,
    platforms: {
      zomato: { price: 449, rating: 4.6, time: 40, discount: 0  },
      swiggy: { price: 429, rating: 4.5, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(449,429,40,45,4.6,4.5,0,10,this.dish); },
  },
  {
    id: 93, category: 'Biryani', restaurant: 'Bawarchi', dish: 'Boneless Chicken Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 319, rating: 4.4, time: 35, discount: 10 },
      swiggy: { price: 299, rating: 4.3, time: 38, discount: 20 },
    },
    get aiRecommendation() { return rec(319,299,35,38,4.4,4.3,10,20,this.dish); },
  },
  {
    id: 94, category: 'Burger', restaurant: "Carl's Jr.", dish: 'Guacamole Bacon Burger',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 419, rating: 4.4, time: 32, discount: 10 },
      swiggy: { price: 399, rating: 4.3, time: 30, discount: 15 },
    },
    get aiRecommendation() { return rec(419,399,32,30,4.4,4.3,10,15,this.dish); },
  },
  {
    id: 95, category: 'Wraps', restaurant: 'Biggies Burger', dish: 'Peri Peri Chicken Wrap',
    image: '/images/wrap.png', isVeg: false,
    platforms: {
      zomato: { price: 199, rating: 4.2, time: 25, discount: 15 },
      swiggy: { price: 189, rating: 4.3, time: 22, discount: 20 },
    },
    get aiRecommendation() { return rec(199,189,25,22,4.2,4.3,15,20,this.dish); },
  },
  {
    id: 96, category: 'Desserts', restaurant: "Kwality Wall's", dish: 'Cornetto Royale',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 89,  rating: 4.1, time: 20, discount: 5  },
      swiggy: { price: 79,  rating: 4.0, time: 18, discount: 10 },
    },
    get aiRecommendation() { return rec(89,79,20,18,4.1,4.0,5,10,this.dish); },
  },
  {
    id: 97, category: 'Beverages', restaurant: 'Shake Shack', dish: 'Vanilla Milkshake',
    image: '/images/beverage.png', isVeg: true,
    platforms: {
      zomato: { price: 349, rating: 4.6, time: 30, discount: 0  },
      swiggy: { price: 329, rating: 4.5, time: 28, discount: 5  },
    },
    get aiRecommendation() { return rec(349,329,30,28,4.6,4.5,0,5,this.dish); },
  },
  {
    id: 98, category: 'Chinese', restaurant: 'The Chinese Hut', dish: 'Schezwan Fried Rice',
    image: '/images/biryani.png', isVeg: true,
    platforms: {
      zomato: { price: 199, rating: 4.1, time: 28, discount: 15 },
      swiggy: { price: 179, rating: 4.2, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(199,179,28,25,4.1,4.2,15,20,this.dish); },
  },
  {
    id: 99, category: 'Indian', restaurant: 'Saravana Bhavan', dish: 'Pongal with Sambar',
    image: '/images/dosa.png', isVeg: true,
    platforms: {
      zomato: { price: 149, rating: 4.3, time: 22, discount: 0  },
      swiggy: { price: 139, rating: 4.2, time: 20, discount: 10 },
    },
    get aiRecommendation() { return rec(149,139,22,20,4.3,4.2,0,10,this.dish); },
  },
  {
    id: 100, category: 'Pizza', restaurant: 'La Pino\'z', dish: 'Loaded Nachos Pizza',
    image: '/images/pizza.png', isVeg: true,
    platforms: {
      zomato: { price: 369, rating: 4.2, time: 32, discount: 20 },
      swiggy: { price: 349, rating: 4.1, time: 30, discount: 25 },
    },
    get aiRecommendation() { return rec(369,349,32,30,4.2,4.1,20,25,this.dish); },
  },
  {
    id: 101, category: 'Momos', restaurant: 'Momo Magic', dish: 'Sichuan Chilli Momos',
    image: '/images/momos.png', isVeg: true,
    platforms: {
      zomato: { price: 189, rating: 4.4, time: 28, discount: 10 },
      swiggy: { price: 169, rating: 4.5, time: 25, discount: 25 },
    },
    get aiRecommendation() { return rec(189,169,28,25,4.4,4.5,10,25,this.dish); },
  },
  {
    id: 102, category: 'Indian', restaurant: 'Dakshin', dish: 'Prawn Masala Curry',
    image: '/images/butter-chicken.png', isVeg: false,
    platforms: {
      zomato: { price: 449, rating: 4.6, time: 40, discount: 5  },
      swiggy: { price: 429, rating: 4.5, time: 45, discount: 10 },
    },
    get aiRecommendation() { return rec(449,429,40,45,4.6,4.5,5,10,this.dish); },
  },
  {
    id: 103, category: 'Biryani', restaurant: 'Bawarchi', dish: 'Egg Biryani',
    image: '/images/biryani.png', isVeg: false,
    platforms: {
      zomato: { price: 249, rating: 4.2, time: 35, discount: 15 },
      swiggy: { price: 229, rating: 4.1, time: 38, discount: 20 },
    },
    get aiRecommendation() { return rec(249,229,35,38,4.2,4.1,15,20,this.dish); },
  },
  {
    id: 104, category: 'Burger', restaurant: 'Wendy\'s', dish: 'Spicy Chicken Sandwich',
    image: '/images/burger.png', isVeg: false,
    platforms: {
      zomato: { price: 259, rating: 4.2, time: 28, discount: 10 },
      swiggy: { price: 239, rating: 4.3, time: 25, discount: 20 },
    },
    get aiRecommendation() { return rec(259,239,28,25,4.2,4.3,10,20,this.dish); },
  },
  {
    id: 105, category: 'Desserts', restaurant: 'CakeZone', dish: 'Blueberry Cheesecake',
    image: '/images/dessert.png', isVeg: true,
    platforms: {
      zomato: { price: 329, rating: 4.6, time: 35, discount: 10 },
      swiggy: { price: 309, rating: 4.5, time: 32, discount: 15 },
    },
    get aiRecommendation() { return rec(329,309,35,32,4.6,4.5,10,15,this.dish); },
  },
];
