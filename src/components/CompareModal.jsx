import { useEffect, useRef } from 'react';
import { X, Trophy, Star, Clock, Tag, Sparkles, ArrowLeftRight, ExternalLink } from 'lucide-react';

/**
 * Side-by-side Compare Modal
 * Opens when user clicks "Compare" on a FoodCard.
 * Shows Price, Delivery Time, Rating, Discount, Savings for both platforms.
 * Highlights the winning column and shows the Recommended Choice.
 */
export default function CompareModal({ item, onClose }) {
  const overlayRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const { zomato: z, swiggy: s } = item.platforms;
  const savings = Math.abs(z.price - s.price);

  // Weighted score to pick winner
  const score = (price, rating, time, discount) => {
    const maxPrice    = Math.max(z.price,    s.price)    || 1;
    const maxRating   = Math.max(z.rating,   s.rating)   || 1;
    const maxTime     = Math.max(z.time,     s.time)      || 1;
    const maxDiscount = Math.max(z.discount || 0, s.discount || 0) || 1;
    return (
      (1 - price    / maxPrice)    * 0.40 +
      (rating       / maxRating)   * 0.35 +
      (1 - time     / maxTime)     * 0.15 +
      ((discount || 0) / maxDiscount) * 0.10
    );
  };
  const zScore    = score(z.price, z.rating, z.time, z.discount || 0);
  const sScore    = score(s.price, s.rating, s.time, s.discount || 0);
  const winner    = zScore >= sScore ? 'zomato' : 'swiggy';
  const winnerName = winner === 'zomato' ? 'Zomato' : 'Swiggy';

  const rows = [
    {
      label: 'Price',
      zVal:  `₹${z.price}`,
      sVal:  `₹${s.price}`,
      zBest: z.price <= s.price,
      sBest: s.price <= z.price,
    },
    {
      label: 'Delivery Time',
      zVal:  `${z.time} min`,
      sVal:  `${s.time} min`,
      zBest: z.time <= s.time,
      sBest: s.time <= z.time,
    },
    {
      label: 'Rating',
      zVal:  `⭐ ${z.rating}`,
      sVal:  `⭐ ${s.rating}`,
      zBest: z.rating >= s.rating,
      sBest: s.rating >= z.rating,
    },
    {
      label: 'Discount',
      zVal:  (z.discount || 0) > 0 ? `${z.discount}% off` : 'None',
      sVal:  (s.discount || 0) > 0 ? `${s.discount}% off` : 'None',
      zBest: (z.discount || 0) >= (s.discount || 0),
      sBest: (s.discount || 0) >= (z.discount || 0),
    },
    {
      label: 'You Save',
      zVal:  z.price < s.price ? `₹${savings}` : '—',
      sVal:  s.price < z.price ? `₹${savings}` : '—',
      zBest: z.price < s.price,
      sBest: s.price < z.price,
    },
  ];

  return (
    <div
      className="compare-overlay"
      ref={overlayRef}
      onClick={handleBackdropClick}
      id="compare-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Compare platforms for ${item.dish}`}
    >
      <div className="compare-modal">
        {/* Header */}
        <div className="compare-modal-header">
          <div className="compare-modal-title">
            <ArrowLeftRight size={20} className="compare-icon" />
            <div>
              <h2>{item.dish}</h2>
              <p className="compare-restaurant">{item.restaurant} · {item.category}</p>
            </div>
          </div>
          <button className="compare-close-btn" onClick={onClose} aria-label="Close compare">
            <X size={20} />
          </button>
        </div>

        {/* Platform column headers */}
        <div className="compare-columns">
          <div className="compare-col-spacer" />
          <div className={`compare-col-header ${winner === 'zomato' ? 'winner-col' : ''}`}>
            <span className="app-dot zomato" style={{ width: 10, height: 10, borderRadius: '50%', display: 'inline-block', marginRight: 6 }} />
            Zomato
            {winner === 'zomato' && (
              <span className="winner-crown">
                <Trophy size={14} /> Best
              </span>
            )}
          </div>
          <div className={`compare-col-header ${winner === 'swiggy' ? 'winner-col' : ''}`}>
            <span className="app-dot swiggy" style={{ width: 10, height: 10, borderRadius: '50%', display: 'inline-block', marginRight: 6 }} />
            Swiggy
            {winner === 'swiggy' && (
              <span className="winner-crown">
                <Trophy size={14} /> Best
              </span>
            )}
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="compare-table">
          {rows.map((row) => (
            <div className="compare-row" key={row.label}>
              <div className="compare-row-label">{row.label}</div>
              <div className={`compare-cell ${row.zBest ? 'cell-best' : ''}`}>
                {row.zVal}
              </div>
              <div className={`compare-cell ${row.sBest ? 'cell-best' : ''}`}>
                {row.sVal}
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Banner */}
        <div className={`compare-recommendation rec-banner-${winner}`}>
          <Sparkles size={16} />
          <span>
            Recommended Choice: <strong>{winnerName}</strong>
            {savings > 0 && ` · Save ₹${savings}`}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="compare-actions">
          <a
            href="https://www.zomato.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`compare-order-btn zomato-btn ${winner === 'zomato' ? 'recommended' : ''}`}
            id="compare-order-zomato"
          >
            Order on Zomato <ExternalLink size={14} />
          </a>
          <a
            href="https://www.swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`compare-order-btn swiggy-btn ${winner === 'swiggy' ? 'recommended' : ''}`}
            id="compare-order-swiggy"
          >
            Order on Swiggy <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
