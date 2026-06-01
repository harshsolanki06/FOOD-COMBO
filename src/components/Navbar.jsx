import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, LogIn, LogOut, ChevronDown, Sparkles, X, User } from 'lucide-react';
import { parseQuery, buildChips } from '../utils/nlpParser';
import { useAuth } from '../context/AuthContext';

const NAV_PLACEHOLDERS = [
  'cheap biryani fast...',
  'best pizza under 300...',
  'top rated burger...',
  'quick momos...',
  'butter chicken deal...',
];

function useRotatingPlaceholder(items, interval = 3000) {
  const [index, setIndex] = useState(0);
  const [fade,  setFade]  = useState(true);

  useEffect(() => {
    const tick = setInterval(() => {
      setFade(false);
      setTimeout(() => { setIndex((i) => (i + 1) % items.length); setFade(true); }, 300);
    }, interval);
    return () => clearInterval(tick);
  }, [items.length, interval]);

  return { text: items[index], fade };
}

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isFocused,   setIsFocused]   = useState(false);
  const [chips,       setChips]       = useState([]);
  const [showChips,   setShowChips]   = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  const navigate  = useNavigate();
  const location  = useLocation();
  const inputRef  = useRef(null);
  const menuRef   = useRef(null);

  const { user, logout, openAuth } = useAuth();
  const { text: placeholderText, fade: placeholderFade } = useRotatingPlaceholder(NAV_PLACEHOLDERS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => { if (!menuRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  useEffect(() => {
    if (!searchValue.trim()) { setChips([]); setShowChips(false); return; }
    const p = parseQuery(searchValue);
    const c = buildChips(p);
    setChips(c);
    setShowChips(c.length > 0 && isFocused);
  }, [searchValue, isFocused]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    const parsed = parseQuery(searchValue);
    const params  = new URLSearchParams({ q: parsed.searchTerm || searchValue.trim() });
    if (parsed.maxPrice)                          params.set('maxPrice', parsed.maxPrice);
    if (parsed.intent === 'fast' || parsed.speed) params.set('sort', 'time');
    if (parsed.intent === 'rated')                params.set('sort', 'rating');
    if (parsed.intent === 'cheap')                params.set('sort', 'price-low');
    navigate(`/search?${params.toString()}`);
    setIsFocused(false);
    inputRef.current?.blur();
  };

  const clearSearch = () => { setSearchValue(''); setChips([]); inputRef.current?.focus(); };

  const isHome = location.pathname === '/';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate('/')} id="navbar-logo" role="button" tabIndex={0}>
          <div className="logo-icon">🍽️</div>
          <span>FoodCompare</span>
        </div>

        {/* AI Search — hidden on home page */}
        {!isHome && (
          <div className={`navbar-search-wrap ${isFocused ? 'focused' : ''}`}>
            <form className="navbar-search" onSubmit={handleSearch}>
              <Sparkles size={13} className="navbar-ai-icon" />
              <Search size={15} className="search-icon" />

              {!searchValue && !isFocused && (
                <span
                  className="navbar-placeholder-animated"
                  aria-hidden="true"
                  style={{ opacity: placeholderFade ? 1 : 0 }}
                >
                  {placeholderText}
                </span>
              )}

              <input
                ref={inputRef}
                type="text"
                placeholder={isFocused ? 'Try "best pizza under ₹300"…' : ''}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => { setIsFocused(false); setShowChips(false); }, 180)}
                id="navbar-search-input"
                autoComplete="off"
                aria-label="AI-powered food search"
              />

              {searchValue && (
                <button type="button" className="navbar-search-clear" onClick={clearSearch} aria-label="Clear search">
                  <X size={13} />
                </button>
              )}
            </form>

            {showChips && chips.length > 0 && (
              <div className="navbar-chips-dropdown" role="status">
                <Sparkles size={11} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span className="navbar-chips-label">AI filters:</span>
                {chips.map((chip) => (
                  <span className="navbar-parsed-chip" key={chip.key}>
                    {chip.icon} {chip.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="navbar-actions">
          <button className="navbar-btn" id="saved-items-btn" onClick={() => {}}>
            <Heart size={18} />
            <span className="nav-text">Saved</span>
          </button>

          {/* ── Logged-out state ── */}
          {!user && (
            <button
              className="navbar-btn primary"
              id="login-btn"
              onClick={() => openAuth('login')}
            >
              <LogIn size={16} />
              <span className="nav-text">Login</span>
            </button>
          )}

          {/* ── Logged-in state: avatar + dropdown ── */}
          {user && (
            <div className="navbar-user-menu" ref={menuRef}>
              <button
                className="navbar-avatar-btn"
                id="user-menu-btn"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="true"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="navbar-avatar"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <span className="navbar-user-name nav-text">{user.name.split(' ')[0]}</span>
                <ChevronDown size={14} className={`navbar-chevron ${menuOpen ? 'open' : ''}`} />
              </button>

              {menuOpen && (
                <div className="navbar-dropdown" role="menu">
                  <div className="navbar-dropdown-header">
                    <img src={user.avatar} alt={user.name} className="navbar-dropdown-avatar" />
                    <div>
                      <p className="navbar-dropdown-name">{user.name}</p>
                      <p className="navbar-dropdown-email">{user.email}</p>
                    </div>
                  </div>

                  <div className="navbar-dropdown-divider" />

                  <button className="navbar-dropdown-item" role="menuitem" onClick={() => setMenuOpen(false)}>
                    <User size={15} /> My Profile
                  </button>
                  <button className="navbar-dropdown-item" role="menuitem" onClick={() => setMenuOpen(false)}>
                    <Heart size={15} /> Saved Deals
                  </button>

                  <div className="navbar-dropdown-divider" />

                  <button
                    className="navbar-dropdown-item danger"
                    role="menuitem"
                    id="logout-btn"
                    onClick={() => { logout(); setMenuOpen(false); }}
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
