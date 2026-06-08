import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Clock, Star, Tag, ArrowUpDown, WifiOff, RefreshCw } from 'lucide-react';
import { searchFood } from '../api';
import FoodCard from '../components/FoodCard';
import SkeletonCard from '../components/SkeletonCard';
import Filters from '../components/Filters';
import Footer from '../components/Footer';
import CompareModal from '../components/CompareModal';
import DecisionTimer from '../components/DecisionTimer';
import { addSaving } from '../components/SavingsTracker';
import { useToast } from '../components/Toast';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query       = searchParams.get('q')        || '';
  const urlMaxPrice = parseInt(searchParams.get('maxPrice') || '0', 10);
  const urlSort     = searchParams.get('sort')     || 'best';

  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState(null);
  const [results,          setResults]          = useState([]);
  const [dataSource,       setDataSource]       = useState(null);
  const [sortBy,           setSortBy]           = useState(urlSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [compareItem,      setCompareItem]      = useState(null);
  const [timerItem,        setTimerItem]        = useState(null);   // Decision timer best item
  const [showTimer,        setShowTimer]        = useState(false);

  const [filters, setFilters] = useState({
    maxPrice:    urlMaxPrice > 0 ? urlMaxPrice : 700,
    maxTime:     60,
    minRating:   0,
    diet:        'all',
    minDiscount: 0,
  });

  const { addToast } = useToast();

  /* ── Fetch ── */
  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setResults([]);
    setShowTimer(false);
    setTimerItem(null);

    searchFood(query, controller.signal)
      .then((data) => {
        setResults(data.results);
        setDataSource(data.source);
        setLoading(false);

        if (data.source === 'mock') {
          addToast({ title: '📡 Demo data', message: 'Showing sample results', type: 'warning', duration: 3000 });
        } else {
          addToast({
            title:    '🎉 Deals found!',
            message:  `${data.results.length} results for "${query}"`,
            type:     'success',
            duration: 3000,
          });
        }

        if (data.results.length > 0) {
          // Find best deal item (biggest savings)
          let best = null;
          let maxDiff = 0;
          data.results.forEach((item) => {
            const diff = Math.abs(item.platforms.zomato.price - item.platforms.swiggy.price);
            if (diff > maxDiff) { maxDiff = diff; best = item; }
          });
          if (best) {
            setTimerItem(best);
            // Show decision timer after 3s
            setTimeout(() => setShowTimer(true), 3000);
            // Update savings tracker
            addSaving(maxDiff);
            window.dispatchEvent(new CustomEvent('savings-updated'));
            // Fire overpay event
            window.dispatchEvent(new CustomEvent('overpay', {
              detail: {
                priceDiff:       maxDiff,
                cheaperPlatform: best.platforms.zomato.price <= best.platforms.swiggy.price ? 'Zomato' : 'Swiggy',
                itemName:        best.dish,
              },
            }));
          }
        }
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  /* ── Filter ── */
  const filteredResults = useMemo(() => {
    return results.filter((item) => {
      const minPrice    = Math.min(item.platforms.zomato.price,    item.platforms.swiggy.price);
      const minTime     = Math.min(item.platforms.zomato.time,     item.platforms.swiggy.time);
      const maxRating   = Math.max(item.platforms.zomato.rating,   item.platforms.swiggy.rating);
      const maxDiscount = Math.max(item.platforms.zomato.discount || 0, item.platforms.swiggy.discount || 0);

      if (minPrice    > filters.maxPrice)    return false;
      if (minTime     > filters.maxTime)     return false;
      if (maxRating   < filters.minRating)   return false;
      if (maxDiscount < filters.minDiscount) return false;
      if (filters.diet === 'veg'     && !item.isVeg) return false;
      if (filters.diet === 'non-veg' &&  item.isVeg) return false;
      return true;
    });
  }, [results, filters]);

  /* ── Sort ── */
  const sortedResults = useMemo(() => {
    const sorted = [...filteredResults];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => Math.min(a.platforms.zomato.price, a.platforms.swiggy.price) - Math.min(b.platforms.zomato.price, b.platforms.swiggy.price));
      case 'price-high':
        return sorted.sort((a, b) => Math.min(b.platforms.zomato.price, b.platforms.swiggy.price) - Math.min(a.platforms.zomato.price, a.platforms.swiggy.price));
      case 'rating':
        return sorted.sort((a, b) => Math.max(b.platforms.zomato.rating, b.platforms.swiggy.rating) - Math.max(a.platforms.zomato.rating, a.platforms.swiggy.rating));
      case 'time':
        return sorted.sort((a, b) => Math.min(a.platforms.zomato.time, a.platforms.swiggy.time) - Math.min(b.platforms.zomato.time, b.platforms.swiggy.time));
      case 'discount':
        return sorted.sort((a, b) => Math.max(b.platforms.zomato.discount || 0, b.platforms.swiggy.discount || 0) - Math.max(a.platforms.zomato.discount || 0, a.platforms.swiggy.discount || 0));
      default:
        return sorted;
    }
  }, [filteredResults, sortBy]);

  const handleRetry = () => {
    setLoading(true); setError(null); setResults([]);
    searchFood(query).then((data) => {
      setResults(data.results); setDataSource(data.source); setLoading(false);
    }).catch((err) => { if (err.name !== 'AbortError') { setError(err.message); setLoading(false); } });
  };

  return (
    <div className="results-page" id="results-page">
      <div className="results-layout">
        {/* Sidebar Filters */}
        <Filters filters={filters} setFilters={setFilters} />

        {/* Results Content */}
        <main className="results-content">
          <div className="results-header">
            <div className="results-count">
              {loading ? 'Searching…' : error ? 'Something went wrong' : (
                <>
                  <span>{sortedResults.length}</span> results for "{query}"
                  {dataSource === 'mock' && <span className="results-source-badge">Demo</span>}
                </>
              )}
            </div>

            {!loading && !error && (
              <div className="results-sort">
                <span className="sort-label">
                  <ArrowUpDown size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                  Sort:
                </span>
                <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} id="sort-select">
                  <option value="best">Best Match</option>
                  <option value="price-low">💰 Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                  <option value="rating">⭐ Highest Rated</option>
                  <option value="time">⚡ Fastest Delivery</option>
                  <option value="discount">🏷️ Best Discount</option>
                </select>
              </div>
            )}
          </div>

          {loading && <><SkeletonCard /><SkeletonCard /><SkeletonCard /></>}

          {!loading && error && (
            <div className="error-state" id="error-state">
              <div className="error-state-icon"><WifiOff size={40} /></div>
              <h3>Unable to fetch results</h3>
              <p>{error}</p>
              <button className="error-retry-btn" onClick={handleRetry}>
                <RefreshCw size={16} /> Try Again
              </button>
            </div>
          )}

          {!loading && !error && sortedResults.length > 0 && (
            <div>
              {sortedResults.map((item, index) => (
                <FoodCard key={item.id} item={item} index={index} onCompare={setCompareItem} />
              ))}
            </div>
          )}

          {!loading && !error && sortedResults.length === 0 && results.length > 0 && (
            <div className="empty-state" id="empty-state">
              <div className="empty-state-emoji">🔍</div>
              <h3>No matches with current filters</h3>
              <p>Try adjusting the price, time, or discount sliders.</p>
            </div>
          )}

          {!loading && !error && results.length === 0 && (
            <div className="empty-state" id="empty-state-no-results">
              <div className="empty-state-emoji">🍽️</div>
              <h3>Nothing found for "{query}"</h3>
              <p>Try a different dish — burger, pizza, biryani, momos…</p>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Bar */}
      <div className="mobile-filter-bar" id="mobile-filter-bar">
        <div className="mobile-filter-bar-inner">
          <button className="mobile-filter-btn" onClick={() => setMobileFilterOpen(true)}>
            <SlidersHorizontal size={16} /> Filters
          </button>
          <button className={`mobile-filter-btn ${sortBy === 'price-low' ? 'active' : ''}`} onClick={() => setSortBy('price-low')}>
            ₹ Cheapest
          </button>
          <button className={`mobile-filter-btn ${sortBy === 'time' ? 'active' : ''}`} onClick={() => setSortBy('time')}>
            <Clock size={15} /> Fastest
          </button>
          <button className={`mobile-filter-btn ${sortBy === 'rating' ? 'active' : ''}`} onClick={() => setSortBy('rating')}>
            <Star size={15} /> Rated
          </button>
          <button className={`mobile-filter-btn ${sortBy === 'discount' ? 'active' : ''}`} onClick={() => setSortBy('discount')}>
            <Tag size={15} /> Deals
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <Filters filters={filters} setFilters={setFilters} isMobile onClose={() => setMobileFilterOpen(false)} />
      )}

      {/* Compare Modal */}
      {compareItem && <CompareModal item={compareItem} onClose={() => setCompareItem(null)} />}

      {/* Decision Timer */}
      {showTimer && timerItem && (
        <DecisionTimer item={timerItem} onDismiss={() => setShowTimer(false)} />
      )}

      <Footer />
    </div>
  );
}
