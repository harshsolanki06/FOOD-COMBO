// Mock data for the Food Comparison Platform

export const suggestions = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Biryani', emoji: '🍛' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Dosa', emoji: '🥞' },
  { name: 'Butter Chicken', emoji: '🍗' },
  { name: 'Rolls', emoji: '🌯' },
  { name: 'Momos', emoji: '🥟' },
  { name: 'Pasta', emoji: '🍝' },
];

export const trendingItems = [
  {
    id: 't1',
    name: 'Chicken Biryani',
    restaurant: 'Paradise Biryani',
    price: '₹249',
    image: '/images/biryani.png',
  },
  {
    id: 't2',
    name: 'Pepperoni Pizza',
    restaurant: 'Domino\'s Pizza',
    price: '₹399',
    image: '/images/pizza.png',
  },
  {
    id: 't3',
    name: 'Classic Burger',
    restaurant: 'Burger King',
    price: '₹179',
    image: '/images/burger.png',
  },
  {
    id: 't4',
    name: 'Butter Chicken',
    restaurant: 'Punjab Grill',
    price: '₹329',
    image: '/images/butter-chicken.png',
  },
];

export const searchResults = [
  {
    id: 1,
    restaurant: 'Paradise Biryani',
    dish: 'Hyderabadi Chicken Biryani',
    image: '/images/biryani.png',
    isVeg: false,
    bestValue: 'swiggy',
    platforms: {
      zomato: { price: 299, rating: 4.2, time: 30 },
      swiggy: { price: 279, time: 40, rating: 4.1 },
    },
    aiRecommendation:
      'Swiggy is ₹20 cheaper, but Zomato delivers 10 minutes faster and has slightly better ratings. Choose Swiggy if you want to save money, or Zomato for faster delivery.',
  },
  {
    id: 2,
    restaurant: "Domino's Pizza",
    dish: 'Farmhouse Pizza (Medium)',
    image: '/images/pizza.png',
    isVeg: true,
    bestValue: 'zomato',
    platforms: {
      zomato: { price: 349, rating: 4.3, time: 25 },
      swiggy: { price: 379, rating: 4.0, time: 30 },
    },
    aiRecommendation:
      'Zomato wins here — it\'s ₹30 cheaper, delivers 5 minutes faster, and has better ratings at 4.3 vs 4.0. Go with Zomato for the best overall deal!',
  },
  {
    id: 3,
    restaurant: 'Burger King',
    dish: 'BK Whopper Meal',
    image: '/images/burger.png',
    isVeg: false,
    bestValue: 'swiggy',
    platforms: {
      zomato: { price: 259, rating: 3.9, time: 35 },
      swiggy: { price: 239, rating: 4.1, time: 25 },
    },
    aiRecommendation:
      'Swiggy is the clear winner — ₹20 cheaper, 10 minutes faster delivery, and a better rating of 4.1. Best deal available!',
  },
  {
    id: 4,
    restaurant: 'Punjab Grill',
    dish: 'Butter Chicken with Naan',
    image: '/images/butter-chicken.png',
    isVeg: false,
    bestValue: 'zomato',
    platforms: {
      zomato: { price: 329, rating: 4.5, time: 35 },
      swiggy: { price: 359, rating: 4.3, time: 40 },
    },
    aiRecommendation:
      'Zomato offers the best value — ₹30 cheaper, faster by 5 minutes, and rated higher at 4.5. The premium choice with better savings!',
  },
  {
    id: 5,
    restaurant: 'Sagar Ratna',
    dish: 'Masala Dosa Combo',
    image: '/images/dosa.png',
    isVeg: true,
    bestValue: 'swiggy',
    platforms: {
      zomato: { price: 199, rating: 4.0, time: 30 },
      swiggy: { price: 179, rating: 4.2, time: 28 },
    },
    aiRecommendation:
      'Swiggy is ₹20 cheaper, slightly faster, and even has a better rating of 4.2 vs 4.0. The perfect choice for South Indian lovers!',
  },
];

export const stats = [
  { number: '50K+', label: 'Price Comparisons Daily' },
  { number: '2,500+', label: 'Restaurants Compared' },
  { number: '₹150', label: 'Avg. Savings per Order' },
  { number: '4.8', label: 'User Satisfaction' },
];

export const howItWorks = [
  {
    step: 1,
    title: 'Search Your Craving',
    description: 'Type any food item or restaurant name. Our platform instantly searches across all major delivery apps.',
  },
  {
    step: 2,
    title: 'Compare Prices',
    description: 'See side-by-side comparisons of price, delivery time, and ratings from Zomato, Swiggy and more.',
  },
  {
    step: 3,
    title: 'Order the Best Deal',
    description: 'Pick the option that suits you — cheapest, fastest, or best-rated — and order directly through the app.',
  },
];
