import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, TrendingUp, Sparkles, X } from 'lucide-react';
import { suggestions, trendingItems, stats, howItWorks } from '../data';
import Footer from '../components/Footer';
import { useToast } from '../components/Toast';
import { parseQuery, buildChips } from '../utils/nlpParser';

// ─── Rotating placeholder suggestions ───────────────────────────────────────
const AI_PLACEHOLDERS = [
  'Best pizza under ₹300…',
  'Cheap biryani fast delivery…',
  'Top rated burger near me…',
  'Butter chicken below ₹350…',
  'Quick momos under ₹150…',
  'Highly rated pasta today…',
  'Budget dosa combo…',
  'Best deal on rolls…',
];

// ─── Scroll-reveal hook ──────────────────────────────────────────────────────
function useRevealOnScroll(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || '0px 0px -60px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

// ─── Animated placeholder hook ───────────────────────────────────────────────
function useRotatingPlaceholder(items, interval = 2800) {
  const [index, setIndex] = useState(0);
  const [fade, setFade]   = useState(true);    // true = fully visible

  useEffect(() => {
    const tick = setInterval(() => {
      setFade(false);                           // fade out
      setTimeout(() => {
        setIndex((i) => (i + 1) % items.length);
        setFade(true);                          // fade in
      }, 350);
    }, interval);
    return () => clearInterval(tick);
  }, [items.length, interval]);

  return { text: items[index], fade };
}

export default function HomePage() {
  const [searchValue, setSearchValue] = useState('');
  const [isFocused,   setIsFocused]   = useState(false);
  const [parsed,      setParsed]      = useState(null);   // ParsedQuery | null
  const [chips,       setChips]       = useState([]);     // filter chips
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { addToast } = useToast();

  // Scroll-reveal refs
  const [trendingRef, trendingVisible] = useRevealOnScroll();
  const [statsRef,    statsVisible]    = useRevealOnScroll();
  const [howRef,      howVisible]      = useRevealOnScroll();

  // Rotating placeholder
  const { text: placeholderText, fade: placeholderFade } = useRotatingPlaceholder(AI_PLACEHOLDERS);

  // ── Parse query as user types ──────────────────────────────────────────────
  useEffect(() => {
    if (!searchValue.trim()) {
      setParsed(null);
      setChips([]);
      return;
    }
    const p = parseQuery(searchValue);
    setParsed(p);
    setChips(buildChips(p));
  }, [searchValue]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleSearch = useCallback((e) => {
    e?.preventDefault();
    const term = parsed?.searchTerm || searchValue.trim();
    if (!term) return;

    // Pass parsed filters via URL params so SearchResultsPage can pre-fill them
    const params = new URLSearchParams({ q: term });
    if (parsed?.maxPrice)            params.set('maxPrice', parsed.maxPrice);
    if (parsed?.intent === 'fast' || parsed?.speed) params.set('sort', 'time');
    if (parsed?.intent === 'rated')  params.set('sort', 'rating');
    if (parsed?.intent === 'cheap')  params.set('sort', 'price-low');

    navigate(`/search?${params.toString()}`);
  }, [parsed, searchValue, navigate]);

  const handleChipRemove = useCallback((key) => {
    // Removing a chip re-parses remaining context (simplified: just clear value)
    if (key === 'food') setSearchValue('');
    else setSearchValue((v) => v.replace(/under\s*₹?\d+/i, '').replace(/cheap|fast|best|rated|budget|quick/gi, '').trim());
  }, []);

  const handleSuggestionClick = (name) => {
    navigate(`/search?q=${encodeURIComponent(name)}`);
    addToast({ title: '🔍 Searching...', message: `Finding the best ${name} deals for you`, type: 'info', duration: 2500 });
  };

  const handleTrendingClick = (item) => {
    navigate(`/search?q=${encodeURIComponent(item.name)}`);
  };

  // Smart hint — changes based on what's been parsed
  const getHintText = () => {
    if (!searchValue.trim())  return 'Try: "cheap biryani fast delivery" or "best pizza under ₹300"';
    if (chips.length === 0)   return 'Press Enter to search · or add filters like "under ₹250" or "fast delivery"';
    if (chips.length === 1)   return 'Great! Add more details like "fast delivery" or "under ₹300" to refine';
    return `AI parsed ${chips.length} filters · Press Enter to search with smart filters applied`;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg">
          <div className="hero-bg-pattern"></div>
          <div className="hero-floating-food" style={{ background: `url(/images/pizza.png) center/cover` }}></div>
          <div className="hero-floating-food" style={{ background: `url(/images/biryani.png) center/cover` }}></div>
          <div className="hero-floating-food" style={{ background: `url(/images/burger.png) center/cover` }}></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Comparing prices across 2,500+ restaurants
          </div>

          <h1 className="hero-title">
            Compare food prices<br />
            across apps <span className="highlight">instantly</span> 🍔
          </h1>

          <p className="hero-subtitle">
            Find the cheapest, fastest, and best-rated option from Zomato, Swiggy &amp; more —
            all in one place. Save up to ₹150 on every order.
          </p>

          {/* ── AI Search Box ─────────────────────────────────────────────── */}
          <form
            className={`search-box ai-search-box ${isFocused ? 'focused' : ''}`}
            onSubmit={handleSearch}
            id="hero-search"
          >
            {/* AI label badge */}
            <div className="ai-search-badge">
              <Sparkles size={11} />
              AI Search
            </div>

            <div className="search-input-wrapper">
              <Search size={20} className="search-icon" />

              {/* Animated placeholder (only shown when input is empty & not focused) */}
              {!searchValue && !isFocused && (
                <span
                  className="search-placeholder-animated"
                  aria-hidden="true"
                  style={{ opacity: placeholderFade ? 1 : 0 }}
                >
                  {placeholderText}
                </span>
              )}

              <input
                ref={inputRef}
                type="text"
                placeholder={isFocused ? 'e.g. "best pizza under ₹300"' : ''}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                id="hero-search-input"
                autoFocus
                autoComplete="off"
                aria-label="Search for food or restaurants using natural language"
              />

              <button type="submit" className="search-btn" disabled={!searchValue.trim()} id="hero-search-btn">
                <span className="btn-text">Search</span>
                <ArrowRight size={18} />
              </button>
            </div>

            {/* ── Parsed filter chips ───────────────────────────────────── */}
            {chips.length > 0 && (
              <div className="parsed-filters" id="parsed-filters" role="list" aria-label="Detected filters">
                <span className="parsed-filters-label">
                  <Sparkles size={10} />
                  AI detected:
                </span>
                {chips.map((chip) => (
                  <span className="parsed-chip" key={chip.key} role="listitem">
                    <span className="parsed-chip-icon">{chip.icon}</span>
                    {chip.label}
                    <button
                      type="button"
                      className="parsed-chip-remove"
                      onClick={() => handleChipRemove(chip.key)}
                      aria-label={`Remove ${chip.label} filter`}
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* ── Smart hint text ───────────────────────────────────────── */}
            <p className="search-hint" id="search-hint" aria-live="polite">
              <Sparkles size={11} style={{ flexShrink: 0 }} />
              {getHintText()}
            </p>
          </form>

          {/* Quick Suggestions */}
          <div className="quick-suggestions" id="quick-suggestions">
            {suggestions.map((s, i) => (
              <button
                key={s.name}
                className="suggestion-chip"
                onClick={() => handleSuggestionClick(s.name)}
                id={`suggestion-${s.name.toLowerCase().replace(/\s+/g, '-')}`}
                style={{
                  animationDelay: `${0.8 + i * 0.06}s`,
                  animation: `fadeInUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${0.8 + i * 0.06}s both`,
                }}
              >
                <span className="chip-emoji">{s.emoji}</span>
                {s.name}
              </button>
            ))}
          </div>

          {/* App Logos */}
          <div className="app-logos">
            <span>Comparing across:</span>
            <div className="app-logo-item">
              <div className="app-logo-icon zomato">Z</div>
              <span className="app-logo-name">Zomato</span>
            </div>
            <div className="app-logo-item">
              <div className="app-logo-icon swiggy">S</div>
              <span className="app-logo-name">Swiggy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section
        className="trending-section"
        id="trending-section"
        ref={trendingRef}
        style={{
          opacity: trendingVisible ? 1 : 0,
          transform: trendingVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <TrendingUp size={24} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--primary)' }} />
              Trending <span className="highlight">Right Now</span>
            </h2>
            <p className="section-subtitle">Most compared dishes in your area</p>
          </div>
        </div>

        <div className="trending-grid">
          {trendingItems.map((item, index) => (
            <div
              key={item.id}
              className="trending-card"
              style={{
                opacity: trendingVisible ? 1 : 0,
                transform: trendingVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)',
                transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s`,
              }}
              onClick={() => handleTrendingClick(item)}
              id={`trending-${item.id}`}
            >
              <img src={item.image} alt={item.name} loading="lazy" />
              <div className="trending-card-overlay">
                <div className="trending-card-name">{item.name}</div>
                <div className="trending-card-meta">{item.restaurant}</div>
              </div>
              <div className="trending-card-price">from {item.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" id="stats-section" ref={statsRef}>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item"
              style={{
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
                transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s`,
              }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        className="how-it-works"
        id="how-it-works"
        ref={howRef}
        style={{
          opacity: howVisible ? 1 : 0,
          transform: howVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <h2 className="section-title">
          How It <span className="highlight">Works</span>
        </h2>
        <p className="section-subtitle">Three simple steps to save money on every order</p>

        <div className="steps-grid">
          {howItWorks.map((step, i) => (
            <div
              key={i}
              className="step-card"
              style={{
                opacity: howVisible ? 1 : 0,
                transform: howVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)',
                transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + i * 0.12}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + i * 0.12}s`,
              }}
            >
              <div className="step-number">{step.step}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
