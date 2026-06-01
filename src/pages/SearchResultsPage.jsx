import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Clock, Star, Flame, ArrowUpDown, WifiOff, RefreshCw } from 'lucide-react';
import { searchFood } from '../api';
import FoodCard from '../components/FoodCard';
import SkeletonCard from '../components/SkeletonCard';
import Filters from '../components/Filters';
import Footer from '../components/Footer';
import { useToast } from '../components/Toast';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query       = searchParams.get('q') || '';
  const urlMaxPrice = parseInt(searchParams.get('maxPrice') || '0', 10);
  const urlSort     = searchParams.get('sort') || 'best';

  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState(null);
  const [results,          setResults]          = useState([]);
  const [dataSource,       setDataSource]        = useState(null);
  const [sortBy,           setSortBy]           = useState(urlSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filters,          setFilters]          = useState({
    maxPrice:  urlMaxPrice > 0 ? urlMaxPrice : 500,
    maxTime:   60,
    minRating: 0,
    diet:      'all',
  });
  const { addToast } = useToast();

  // Fetch results from API — use AbortController to cancel stale requests
  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setResults([]);

    searchFood(query, controller.signal)
      .then((data) => {
        setResults(data.results);
        setDataSource(data.source);
        setLoading(false);

        if (data.source === 'mock') {
          addToast({
            title: '📡 Using demo data',
            message: 'API unavailable — showing sample results',
            type: 'warning',
            duration: 3500,
          });
        } else {
          addToast({
            title: '🎉 Best deals found!',
            message: `${data.results.length} results for "${query}"`,
            type: 'success',
            duration: 3500,
          });
        }

        // Find the item with the biggest price gap and fire the overpay alert
        if (data.results.length > 0) {
          let maxDiff = 0;
          let bestItem = null;
          let cheaperPlatform = '';

          data.results.forEach((item) => {
            const zPrice = item.platforms.zomato.price;
            const sPrice = item.platforms.swiggy.price;
            const diff   = Math.abs(zPrice - sPrice);
            if (diff > maxDiff) {
              maxDiff          = diff;
              bestItem         = item;
              cheaperPlatform  = zPrice < sPrice ? 'Zomato' : 'Swiggy';
            }
          });

          if (maxDiff > 0 && bestItem) {
            window.dispatchEvent(
              new CustomEvent('overpay', {
                detail: {
                  priceDiff:       maxDiff,
                  cheaperPlatform,
                  itemName:        bestItem.dish,
                },
              })
            );
          }
        }
      })
      .catch((err) => {
        // Ignore AbortError — it's an intentional cancellation
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    // Cancel the fetch when query changes or component unmounts
    return () => controller.abort();
  }, [query]);


  // Filter results
  const filteredResults = useMemo(() => {
    return results.filter((item) => {
      const minPrice = Math.min(item.platforms.zomato.price, item.platforms.swiggy.price);
      const minTime = Math.min(item.platforms.zomato.time, item.platforms.swiggy.time);
      const maxRating = Math.max(item.platforms.zomato.rating, item.platforms.swiggy.rating);

      if (minPrice > filters.maxPrice) return false;
      if (minTime > filters.maxTime) return false;
      if (maxRating < filters.minRating) return false;
      if (filters.diet === 'veg' && !item.isVeg) return false;
      if (filters.diet === 'non-veg' && item.isVeg) return false;

      return true;
    });
  }, [results, filters]);

  // Sort results
  const sortedResults = useMemo(() => {
    const sorted = [...filteredResults];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => {
          const aMin = Math.min(a.platforms.zomato.price, a.platforms.swiggy.price);
          const bMin = Math.min(b.platforms.zomato.price, b.platforms.swiggy.price);
          return aMin - bMin;
        });
      case 'price-high':
        return sorted.sort((a, b) => {
          const aMin = Math.min(a.platforms.zomato.price, a.platforms.swiggy.price);
          const bMin = Math.min(b.platforms.zomato.price, b.platforms.swiggy.price);
          return bMin - aMin;
        });
      case 'rating':
        return sorted.sort((a, b) => {
          const aMax = Math.max(a.platforms.zomato.rating, a.platforms.swiggy.rating);
          const bMax = Math.max(b.platforms.zomato.rating, b.platforms.swiggy.rating);
          return bMax - aMax;
        });
      case 'time':
        return sorted.sort((a, b) => {
          const aMin = Math.min(a.platforms.zomato.time, a.platforms.swiggy.time);
          const bMin = Math.min(b.platforms.zomato.time, b.platforms.swiggy.time);
          return aMin - bMin;
        });
      default:
        return sorted;
    }
  }, [filteredResults, sortBy]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setResults([]);
    searchFood(query)
      .then((data) => {
        setResults(data.results);
        setDataSource(data.source);
        setLoading(false);
        addToast({
          title: '🎉 Best deals found!',
          message: `${data.results.length} results for "${query}"`,
          type: 'success',
          duration: 3000,
        });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });
  };

  return (
    <div className="results-page" id="results-page">
      <div className="results-layout">
        {/* Desktop Filters Sidebar */}
        <Filters filters={filters} setFilters={setFilters} />

        {/* Results Content */}
        <main className="results-content">
          <div className="results-header">
            <div className="results-count">
              {loading ? (
                'Searching...'
              ) : error ? (
                'Something went wrong'
              ) : (
                <>
                  <span>{sortedResults.length}</span> results for "{query}"
                  {dataSource === 'mock' && (
                    <span className="results-source-badge">Demo</span>
                  )}
                </>
              )}
            </div>

            {!loading && !error && (
              <div className="results-sort">
                <span className="sort-label">
                  <ArrowUpDown size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                  Sort by:
                </span>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  id="sort-select"
                >
                  <option value="best">Best Match</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="time">Fastest Delivery</option>
                </select>
              </div>
            )}
          </div>

          {/* Loading Skeleton — show 4 cards for a richer loading feel */}
          {loading && (
            <div>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="error-state" id="error-state">
              <div className="error-state-icon">
                <WifiOff size={40} />
              </div>
              <h3>Unable to fetch results</h3>
              <p>{error}</p>
              <button className="error-retry-btn" onClick={handleRetry}>
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          )}

          {/* Results */}
          {!loading && !error && sortedResults.length > 0 && (
            <div>
              {sortedResults.map((item, index) => (
                <FoodCard key={item.id} item={item} index={index} />
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && !error && sortedResults.length === 0 && results.length > 0 && (
            <div className="empty-state" id="empty-state">
              <div className="empty-state-emoji">🔍</div>
              <h3>No food found</h3>
              <p>Try adjusting your filters — results exist but none match the current criteria</p>
            </div>
          )}

          {/* No Results from API */}
          {!loading && !error && results.length === 0 && (
            <div className="empty-state" id="empty-state-no-api">
              <div className="empty-state-emoji">🍽️</div>
              <h3>No food found</h3>
              <p>We couldn't find any matches for "{query}". Try a different dish or restaurant name.</p>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Bar */}
      <div className="mobile-filter-bar" id="mobile-filter-bar">
        <div className="mobile-filter-bar-inner">
          <button
            className="mobile-filter-btn"
            onClick={() => setMobileFilterOpen(true)}
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>
          <button
            className={`mobile-filter-btn ${sortBy === 'price-low' ? 'active' : ''}`}
            onClick={() => setSortBy('price-low')}
          >
            <span style={{ fontSize: '1rem' }}>₹</span>
            Cheapest
          </button>
          <button
            className={`mobile-filter-btn ${sortBy === 'time' ? 'active' : ''}`}
            onClick={() => setSortBy('time')}
          >
            <Clock size={18} />
            Fastest
          </button>
          <button
            className={`mobile-filter-btn ${sortBy === 'rating' ? 'active' : ''}`}
            onClick={() => setSortBy('rating')}
          >
            <Star size={18} />
            Top Rated
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <Filters
          filters={filters}
          setFilters={setFilters}
          isMobile={true}
          onClose={() => setMobileFilterOpen(false)}
        />
      )}

      <Footer />
    </div>
  );
}
