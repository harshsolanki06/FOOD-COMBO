import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, ArrowRight, X } from 'lucide-react';
import { parseQuery, buildChips } from '../utils/nlpParser';
import { searchResults as foodData } from '../data';
import FoodBattle from '../components/FoodBattle';
import ComboFinder from '../components/ComboFinder';
import SavingsTracker from '../components/SavingsTracker';
import HungerBudgetBar from '../components/HungerBudgetBar';
import Footer from '../components/Footer';

/* ── Rotating search placeholders ── */
const PLACEHOLDERS = [
  '🍕 Paneer Pizza...',
  '🍔 Chicken Burger...',
  '🍛 Hyderabadi Biryani...',
  '🥟 Veg Momos...',
  '☕ Cold Coffee...',
  '🌯 Paneer Wrap...',
];

function useRotating(items, ms = 2800) {
  const [i, setI]     = useState(0);
  const [fade, setFade] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => { setI((p) => (p + 1) % items.length); setFade(true); }, 300);
    }, ms);
    return () => clearInterval(t);
  }, [items.length, ms]);
  return { text: items[i], fade };
}

/* ── Trending data derived from dataset ── */
const TRENDING = [
  { name: 'Biryani',    emoji: '🍛', count: 8, minPrice: 169, img: '/images/biryani.png',   q: 'biryani' },
  { name: 'Pizza',      emoji: '🍕', count: 7, minPrice: 199, img: '/images/pizza.png',     q: 'pizza' },
  { name: 'Burgers',    emoji: '🍔', count: 8, minPrice: 119, img: '/images/burger.png',    q: 'burger' },
  { name: 'Momos',      emoji: '🥟', count: 6, minPrice: 99,  img: '/images/momos.png',     q: 'momos' },
  { name: 'Beverages',  emoji: '☕', count: 5, minPrice: 89,  img: '/images/cold-coffee.png',q: 'coffee' },
  { name: 'Desserts',   emoji: '🧇', count: 5, minPrice: 89,  img: '/images/dessert.png',   q: 'dessert' },
  { name: 'Wraps',      emoji: '🌯', count: 5, minPrice: 109, img: '/images/wrap.png',      q: 'wrap' },
  { name: 'Chinese',    emoji: '🥡', count: 5, minPrice: 149, img: '/images/noodles.png',   q: 'noodles' },
];

/* ── HEAT items for heatmap bar ── */
const HEAT_ITEMS = [
  { name: 'Biryani',         emoji: '🍛', rank: '#1' },
  { name: 'Butter Chicken',  emoji: '🍗', rank: '#2' },
  { name: 'Margherita',      emoji: '🍕', rank: '#3' },
  { name: 'Chicken Momos',   emoji: '🥟', rank: '#4' },
  { name: 'Veg Burger',      emoji: '🍔', rank: '#5' },
  { name: 'Cold Coffee',     emoji: '☕', rank: '#6' },
  { name: 'Paneer Wrap',     emoji: '🌯', rank: '#7' },
  { name: 'Noodles',         emoji: '🍜', rank: '#8' },
  { name: 'Chole Bhature',   emoji: '🍲', rank: '#9' },
  { name: 'Gulab Jamun',     emoji: '🍮', rank: '#10' },
];

/* ── Battle items (3 items from dataset) ── */
const BATTLE_IDS = [1, 10, 20]; // Veg Whopper, Farmhouse, Veg Biryani

export default function HomePage() {
  const navigate  = useNavigate();
  const inputRef  = useRef(null);

  const [searchValue,   setSearchValue]   = useState('');
  const [isFocused,     setIsFocused]     = useState(false);
  const [chips,         setChips]         = useState([]);
  const [hungerMode,    setHungerMode]    = useState(false);
  const [budgetMode,    setBudgetMode]    = useState(false);
  const [budgetAmount,  setBudgetAmount]  = useState(200);

  const { text: placeholder, fade } = useRotating(PLACEHOLDERS);

  useEffect(() => {
    if (!searchValue.trim()) { setChips([]); return; }
    const parsed = parseQuery(searchValue);
    setChips(buildChips(parsed));
  }, [searchValue]);

  const handleSearch = (e) => {
    e?.preventDefault();
    const term = searchValue.trim();
    if (!term) return;
    const parsed = parseQuery(term);
    const params = new URLSearchParams({ q: parsed.searchTerm || term });
    if (hungerMode)                                params.set('sort', 'time');
    if (budgetMode)                                params.set('maxPrice', budgetAmount);
    if (parsed.maxPrice && !budgetMode)            params.set('maxPrice', parsed.maxPrice);
    if (parsed.intent === 'fast' && !hungerMode)   params.set('sort', 'time');
    if (parsed.intent === 'rated')                 params.set('sort', 'rating');
    if (parsed.intent === 'cheap')                 params.set('sort', 'price-low');
    navigate(`/search?${params.toString()}`);
  };

  const quickSearch = (q) => {
    const params = new URLSearchParams({ q });
    if (hungerMode) params.set('sort', 'time');
    if (budgetMode) params.set('maxPrice', budgetAmount);
    navigate(`/search?${params.toString()}`);
  };

  // Pick battle items from dataset
  const battleItems = foodData.filter((d) => BATTLE_IDS.includes(d.id));

  return (
    <div className="home-page" id="home-page">

      {/* ── HERO ── */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <div className="badge-dot" />
            <Sparkles size={13} />
            Your AI Food Decision Engine
          </div>

          <h1 className="hero-title">
            Compare. Save.{' '}
            <span className="highlight">Eat Smarter.</span>
          </h1>

          <p className="hero-subtitle">
            Stop overpaying. Food Combo instantly finds the best price, fastest delivery,
            and smartest deal across Zomato &amp; Swiggy — powered by AI.
          </p>

          {/* Search Box */}
          <div className={`ai-search-box ${isFocused ? 'focused' : ''}`} id="hero-search-box">
            <div className="ai-search-badge">
              <Sparkles size={11} /> AI-Powered Search
            </div>

            <form onSubmit={handleSearch}>
              <div className="search-input-wrapper">
                <Search size={20} className="search-icon" />

                {!searchValue && !isFocused && (
                  <span
                    className="search-placeholder-animated"
                    aria-hidden="true"
                    style={{ opacity: fade ? 1 : 0, transition: 'opacity 0.3s' }}
                  >
                    {placeholder}
                  </span>
                )}

                <input
                  ref={inputRef}
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 150)}
                  id="hero-search-input"
                  autoComplete="off"
                  aria-label="Search for food"
                  placeholder={isFocused ? 'Try "best pizza under ₹300"…' : ''}
                />

                <button type="submit" className="search-btn" id="hero-search-btn" disabled={!searchValue.trim()}>
                  <Search size={16} /> Find Best Deal
                </button>
              </div>

              {/* Parsed Chips */}
              {chips.length > 0 && (
                <div className="parsed-filters">
                  <span className="parsed-filters-label"><Sparkles size={10} /> AI detected:</span>
                  {chips.map((c) => (
                    <span key={c.key} className="parsed-chip">
                      <span className="parsed-chip-icon">{c.icon}</span>
                      {c.label}
                    </span>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Quick suggestion chips */}
          <div className="quick-suggestions">
            {['🍕 Pizza', '🍔 Burger', '🍛 Biryani', '🥟 Momos', '☕ Coffee', '🌯 Wraps'].map((s) => {
              const [emoji, ...rest] = s.split(' ');
              const label = rest.join(' ');
              return (
                <button key={s} className="suggestion-chip" onClick={() => quickSearch(label.toLowerCase())}
                  id={`suggest-${label.toLowerCase()}`}>
                  <span className="chip-emoji">{emoji}</span> {label}
                </button>
              );
            })}
          </div>

          {/* Platform logos */}
          <div className="app-logos">
            <span>Comparing prices on</span>
            <div className="app-logo-item">
              <div className="app-logo-icon zomato">Z</div>
              <span className="app-logo-name">Zomato</span>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>vs</span>
            <div className="app-logo-item">
              <div className="app-logo-icon swiggy">S</div>
              <span className="app-logo-name">Swiggy</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── HUNGER / BUDGET MODE BAR ── */}
      <HungerBudgetBar
        hungerMode={hungerMode}     setHungerMode={setHungerMode}
        budgetMode={budgetMode}     setBudgetMode={setBudgetMode}
        budgetAmount={budgetAmount} setBudgetAmount={setBudgetAmount}
      />

      {/* ── STATS ── */}
      <div className="stats-section" id="stats-section">
        <div className="stats-grid">
          {[
            { number: '105+',  label: 'Dishes Tracked' },
            { number: '50+',   label: 'Restaurants' },
            { number: '₹70',   label: 'Avg. Savings / Order' },
            { number: '100%',  label: 'Free Forever' },
          ].map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TRENDING NEAR YOU (Heatmap) ── */}
      <section className="trending-section" id="trending-section">
        <div className="section-header">
          <h2 className="section-title">🔥 Trending Near You</h2>
          <p className="section-subtitle">Most searched categories right now</p>
        </div>

        {/* Heat pills */}
        <div className="heatmap-grid" id="heatmap-grid">
          {HEAT_ITEMS.map((h, i) => (
            <button
              key={h.name}
              className="heat-item"
              id={`heat-${h.name.toLowerCase().replace(/\s/g, '-')}`}
              onClick={() => quickSearch(h.name.toLowerCase())}
            >
              <span className="heat-rank">{h.rank}</span>
              <span className="heat-emoji">{h.emoji}</span>
              {h.name}
            </button>
          ))}
        </div>

        {/* Trending card grid */}
        <div className="trending-grid" style={{ marginTop: '2.5rem' }} id="trending-grid">
          {TRENDING.map((t) => (
            <div
              key={t.name}
              className="trending-card"
              onClick={() => quickSearch(t.q)}
              id={`trending-${t.name.toLowerCase()}`}
            >
              <img src={t.img} alt={t.name} onError={(e) => { e.target.src = '/images/biryani.png'; }} />
              <div className="trending-card-price">From ₹{t.minPrice}</div>
              <div className="trending-card-overlay">
                <div className="trending-card-name">{t.emoji} {t.name}</div>
                <div className="trending-card-meta">{t.count} options available</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOD BATTLES ── */}
      <section className="battle-section" id="battle-section">
        <div className="section-header">
          <h2 className="section-title">⚔️ Food Battles</h2>
          <p className="section-subtitle">
            Swiggy vs Zomato — head to head. Who wins today?
          </p>
        </div>

        <div className="battle-grid">
          {battleItems.map((item) => (
            <FoodBattle key={item.id} item={item} onClick={() => quickSearch(item.dish)} />
          ))}
          {/* Extra battle — Paneer Biryani */}
          {foodData.filter((d) => d.dish === 'Paneer Biryani').slice(0, 1).map((item) => (
            <FoodBattle key={`extra-${item.id}`} item={item} onClick={() => quickSearch(item.dish)} />
          ))}
        </div>
      </section>

      {/* ── COMBO FINDER ── */}
      <section className="combo-section" id="combo-section">
        <div className="combo-section-inner">
          <div className="section-header">
            <h2 className="section-title">🎯 Combo Finder</h2>
            <p className="section-subtitle">
              Perfect meal combos — with the best platform price calculated for you
            </p>
          </div>
          <ComboFinder />
        </div>
      </section>

      {/* ── SAVINGS DASHBOARD ── */}
      <section className="savings-section" id="savings-section">
        <div className="section-header">
          <h2 className="section-title">💰 Savings Dashboard</h2>
          <p className="section-subtitle">
            Every rupee saved is a rupee earned. Track your smart choices.
          </p>
        </div>
        <SavingsTracker />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Three steps to smarter food decisions</p>
        </div>
        <div className="steps-grid">
          {[
            { n: '1', title: 'Search Any Dish', desc: 'Type any dish name, restaurant, or cuisine. Our AI parses your intent and finds all matching options.' },
            { n: '2', title: 'Compare Instantly', desc: 'See side-by-side prices, delivery times, ratings, and discounts from Zomato and Swiggy in one glance.' },
            { n: '3', title: 'Order the Best Deal', desc: 'Our Smart Food Score™ picks the winner. Tap Order Now and save money on every single meal.' },
          ].map((s) => (
            <div key={s.n} className="step-card" id={`step-${s.n}`}>
              <div className="step-number">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
