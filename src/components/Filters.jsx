import { SlidersHorizontal, X } from 'lucide-react';

export default function Filters({ filters, setFilters, isMobile = false, onClose }) {
  const handlePriceChange    = (e) => setFilters((p) => ({ ...p, maxPrice:    Number(e.target.value) }));
  const handleTimeChange     = (e) => setFilters((p) => ({ ...p, maxTime:     Number(e.target.value) }));
  const handleDiscountChange = (e) => setFilters((p) => ({ ...p, minDiscount: Number(e.target.value) }));

  const handleRatingChange = (rating) =>
    setFilters((p) => ({ ...p, minRating: p.minRating === rating ? 0 : rating }));

  const handleDietChange = (diet) =>
    setFilters((p) => ({ ...p, diet: p.diet === diet ? 'all' : diet }));

  const clearFilters = () =>
    setFilters({ maxPrice: 700, maxTime: 60, minRating: 0, diet: 'all', minDiscount: 0 });

  const content = (
    <>
      <div className="filters-header">
        <h3>
          <SlidersHorizontal size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Filters
        </h3>
        <span className="filters-clear" onClick={clearFilters} role="button" tabIndex={0}>Clear all</span>
      </div>

      {/* Price Range */}
      <div className="filter-group">
        <label className="filter-label">Max Price</label>
        <div className="filter-range">
          <span>₹0</span>
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>₹{filters.maxPrice}</span>
        </div>
        <input type="range" className="range-slider"
          min="50" max="700" step="10"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          id="price-filter"
        />
      </div>

      {/* Delivery Time */}
      <div className="filter-group">
        <label className="filter-label">Max Delivery Time</label>
        <div className="filter-range">
          <span>10 min</span>
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{filters.maxTime} min</span>
        </div>
        <input type="range" className="range-slider"
          min="10" max="60" step="5"
          value={filters.maxTime}
          onChange={handleTimeChange}
          id="time-filter"
        />
      </div>

      {/* Minimum Discount */}
      <div className="filter-group">
        <label className="filter-label">Min Discount</label>
        <div className="filter-range">
          <span>0%</span>
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{filters.minDiscount}% off</span>
        </div>
        <input type="range" className="range-slider"
          min="0" max="50" step="5"
          value={filters.minDiscount}
          onChange={handleDiscountChange}
          id="discount-filter"
        />
      </div>

      {/* Minimum Rating */}
      <div className="filter-group">
        <label className="filter-label">Minimum Rating</label>
        <div className="rating-options">
          {[3, 3.5, 4, 4.5].map((r) => (
            <button
              key={r}
              className={`rating-btn ${filters.minRating === r ? 'active' : ''}`}
              onClick={() => handleRatingChange(r)}
            >
              {r}+⭐
            </button>
          ))}
        </div>
      </div>

      {/* Diet Preference */}
      <div className="filter-group">
        <label className="filter-label">Diet Preference</label>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${filters.diet === 'veg' ? 'active' : ''}`}
            onClick={() => handleDietChange('veg')}
            id="veg-filter"
          >
            <span className="veg-dot green" /> Veg
          </button>
          <button
            className={`toggle-btn ${filters.diet === 'non-veg' ? 'active' : ''}`}
            onClick={() => handleDietChange('non-veg')}
            id="nonveg-filter"
          >
            <span className="veg-dot red" /> Non-Veg
          </button>
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <div className="mobile-filter-drawer" id="mobile-filter-drawer">
        <div className="mobile-filter-overlay" onClick={onClose} />
        <div className="mobile-filter-content">
          <div className="mobile-filter-handle" />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
            <button onClick={onClose} style={{ background: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
              <X size={20} />
            </button>
          </div>
          {content}
        </div>
      </div>
    );
  }

  return (
    <aside className="filters-sidebar" id="filters-sidebar">
      {content}
    </aside>
  );
}
