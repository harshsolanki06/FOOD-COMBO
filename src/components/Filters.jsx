import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

export default function Filters({ filters, setFilters, isMobile = false, onClose }) {
  const handlePriceChange = (e) => {
    setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }));
  };

  const handleTimeChange = (e) => {
    setFilters((prev) => ({ ...prev, maxTime: Number(e.target.value) }));
  };

  const handleRatingChange = (rating) => {
    setFilters((prev) => ({
      ...prev,
      minRating: prev.minRating === rating ? 0 : rating,
    }));
  };

  const handleDietChange = (diet) => {
    setFilters((prev) => ({
      ...prev,
      diet: prev.diet === diet ? 'all' : diet,
    }));
  };

  const clearFilters = () => {
    setFilters({
      maxPrice: 500,
      maxTime: 60,
      minRating: 0,
      diet: 'all',
    });
  };

  const content = (
    <>
      <div className="filters-header">
        <h3>
          <SlidersHorizontal size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Filters
        </h3>
        <span className="filters-clear" onClick={clearFilters}>
          Clear all
        </span>
      </div>

      <div className="filter-group">
        <label className="filter-label">Price Range</label>
        <div className="filter-range">
          <span>₹0</span>
          <span>₹{filters.maxPrice}</span>
        </div>
        <input
          type="range"
          className="range-slider"
          min="50"
          max="500"
          step="10"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          id="price-filter"
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">Delivery Time</label>
        <div className="filter-range">
          <span>10 min</span>
          <span>{filters.maxTime} min</span>
        </div>
        <input
          type="range"
          className="range-slider"
          min="10"
          max="60"
          step="5"
          value={filters.maxTime}
          onChange={handleTimeChange}
          id="time-filter"
        />
      </div>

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

      <div className="filter-group">
        <label className="filter-label">Diet Preference</label>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${filters.diet === 'veg' ? 'active' : ''}`}
            onClick={() => handleDietChange('veg')}
            id="veg-filter"
          >
            <span className="veg-dot green"></span>
            Veg
          </button>
          <button
            className={`toggle-btn ${filters.diet === 'non-veg' ? 'active' : ''}`}
            onClick={() => handleDietChange('non-veg')}
            id="nonveg-filter"
          >
            <span className="veg-dot red"></span>
            Non-Veg
          </button>
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <div className="mobile-filter-drawer" id="mobile-filter-drawer">
        <div className="mobile-filter-overlay" onClick={onClose}></div>
        <div className="mobile-filter-content">
          <div className="mobile-filter-handle"></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
            <button onClick={onClose} style={{ background: 'none', color: 'var(--text-muted)' }}>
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
