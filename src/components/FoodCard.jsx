import { useState, useEffect, useRef } from 'react';
import { Heart, ExternalLink, GitCompare, Star, Clock, Tag, Sparkles } from 'lucide-react';
import CompareModal from './CompareModal';
import SmartScore from './SmartScore';

/* ── Weighted recommendation score ── */
function computeRecommended(item) {
  const { zomato: z, swiggy: s } = item.platforms;

  const minP = Math.min(z.price, s.price) || 1;
  const maxP = Math.max(z.price, s.price) || 1;
  const minT = Math.min(z.time,  s.time)  || 1;
  const maxT = Math.max(z.time,  s.time)  || 1;

  const zScore =
    ((maxP - z.price) / (maxP - minP + 1)) * 0.40 +
    (z.rating / 5)                          * 0.35 +
    ((maxT - z.time)  / (maxT - minT + 1)) * 0.15 +
    ((z.discount || 0) / 50)               * 0.10;

  const sScore =
    ((maxP - s.price) / (maxP - minP + 1)) * 0.40 +
    (s.rating / 5)                          * 0.35 +
    ((maxT - s.time)  / (maxT - minT + 1)) * 0.15 +
    ((s.discount || 0) / 50)               * 0.10;

  const winner   = zScore >= sScore ? 'zomato' : 'swiggy';
  const loserP   = winner === 'zomato' ? s.price  : z.price;
  const winnerP  = winner === 'zomato' ? z.price  : s.price;
  const savings  = Math.max(0, loserP - winnerP);
  const platform = winner === 'zomato' ? 'Zomato' : 'Swiggy';

  // AI checkmarks
  const checks = [];
  if (winnerP === Math.min(z.price, s.price))               checks.push('✓ Cheapest Option');
  if ((winner === 'zomato' ? z.time : s.time) === Math.min(z.time, s.time)) checks.push('✓ Fastest Delivery');
  if ((winner === 'zomato' ? z.rating : s.rating) === Math.max(z.rating, s.rating)) checks.push('✓ Highest Rated');
  if (savings > 0)                                           checks.push(`✓ Save ₹${savings}`);

  return { platform, savings, checks, winner };
}

const categoryEmojis = {
  Burger: '🍔', Pizza: '🍕', Biryani: '🍛', Momos: '🥟',
  Wraps: '🌯', Desserts: '🧇', Beverages: '☕', Indian: '🍲', Chinese: '🥡',
};

/* Correct image per category — override wrong per-item images */
const categoryImages = {
  Burger:    '/images/burger.png',
  Pizza:     '/images/pizza.png',
  Biryani:   '/images/biryani.png',
  Momos:     '/images/momos.png',
  Wraps:     '/images/wrap.png',
  Desserts:  '/images/dessert.png',
  Beverages: '/images/cold-coffee.png',
  Indian:    '/images/butter-chicken.png',
  Chinese:   '/images/noodles.png',
};


export default function FoodCard({ item, index = 0, onCompare }) {
  const [saved,    setSaved]    = useState(false);
  const [showModal,setShowModal]= useState(false);
  const [visible,  setVisible]  = useState(false);
  const cardRef = useRef(null);

  // IntersectionObserver entrance animation
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  const { zomato: z, swiggy: s } = item.platforms;
  const rec = computeRecommended(item);

  const cheaperPlatform  = z.price <= s.price ? 'zomato' : 'swiggy';
  const cheapestPrice    = Math.min(z.price, s.price);
  const savings          = Math.abs(z.price - s.price);

  const handleCompare = () => {
    if (onCompare) onCompare(item);
    else setShowModal(true);
  };

  return (
    <>
      <article
        ref={cardRef}
        className="food-card"
        id={`food-card-${item.id}`}
        style={{
          opacity:    visible ? 1 : 0,
          transform:  visible ? 'translateY(0)' : 'translateY(20px)',
          transition: `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`,
        }}
        role="article"
        aria-label={`${item.dish} from ${item.restaurant}`}
      >
        <div className="food-card-inner">

          {/* Image */}
          <div className="food-card-image">
            <img
              src={categoryImages[item.category] || item.image || '/images/biryani.png'}
              alt={item.dish}
              loading="lazy"
              onError={(e) => { e.target.src = '/images/biryani.png'; }}
            />
            {savings > 0 && (
              <div className="best-deal-badge">
                🏆 Save ₹{savings}
              </div>
            )}
            {item.category && (
              <div className="category-pill">
                {categoryEmojis[item.category] || '🍽️'} {item.category}
              </div>
            )}
          </div>

          {/* Body */}
          <div className="food-card-body">

            {/* Header */}
            <div className="food-card-top">
              <div>
                <div className="food-card-restaurant">{item.restaurant}</div>
                <div className="food-card-name">
                  {item.isVeg !== undefined && (
                    <span className={`food-card-veg ${item.isVeg ? 'veg' : 'non-veg'}`}
                      title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'} />
                  )}
                  {item.dish}
                  {savings > 0 && (
                    <span className="savings-badge">💚 ₹{savings} off</span>
                  )}
                </div>
              </div>
            </div>

            {/* Smart Food Score */}
            <SmartScore platforms={item.platforms} />

            {/* Price Comparison Table */}
            <div className="price-comparison" id={`price-table-${item.id}`}>
              <div className="price-row header">
                <div>Platform</div>
                <div>Price</div>
                <div>Time</div>
                <div>Rating</div>
                <div>Discount</div>
              </div>

              {/* Zomato row */}
              <div className={`price-row ${cheaperPlatform === 'zomato' ? 'best' : ''}`}>
                <div className="app-name">
                  <span className="app-dot zomato" />
                  Zomato
                </div>
                <div className={`price ${cheaperPlatform === 'zomato' ? 'cheapest' : ''}`}>
                  ₹{z.price}
                </div>
                <div className="time">
                  <Clock size={11} style={{ marginRight: 3 }} />{z.time}m
                </div>
                <div className="rating">
                  <span className="star"><Star size={11} fill="currentColor" /></span>
                  {z.rating}
                </div>
                <div className="discount-cell">
                  {z.discount > 0
                    ? <span className="discount-tag"><Tag size={10} />{z.discount}%</span>
                    : <span className="no-discount">—</span>}
                </div>
              </div>

              {/* Swiggy row */}
              <div className={`price-row ${cheaperPlatform === 'swiggy' ? 'best' : ''}`}>
                <div className="app-name">
                  <span className="app-dot swiggy" />
                  Swiggy
                </div>
                <div className={`price ${cheaperPlatform === 'swiggy' ? 'cheapest' : ''}`}>
                  ₹{s.price}
                </div>
                <div className="time">
                  <Clock size={11} style={{ marginRight: 3 }} />{s.time}m
                </div>
                <div className="rating">
                  <span className="star"><Star size={11} fill="currentColor" /></span>
                  {s.rating}
                </div>
                <div className="discount-cell">
                  {s.discount > 0
                    ? <span className="discount-tag"><Tag size={10} />{s.discount}%</span>
                    : <span className="no-discount">—</span>}
                </div>
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="ai-recommendation" id={`ai-rec-${item.id}`}>
              <div className="ai-orb ai-orb-1" />
              <div className="ai-orb ai-orb-2" />
              <div className="ai-recommendation-header">
                <div className="ai-icon">
                  <Sparkles size={14} />
                </div>
                <div className="ai-recommendation-label">
                  <span className="ai-recommendation-title">AI Recommendation</span>
                  <span className="ai-recommendation-subtitle">Based on price · speed · rating · discount</span>
                </div>
                <div className="ai-badge">Smart Pick</div>
              </div>
              <div className="ai-recommendation-divider" />
              <p>
                Choose <strong style={{ color: 'var(--primary)' }}>{rec.platform}</strong>
                {rec.savings > 0 ? ` — save ₹${rec.savings} on this order` : ' for the best overall value'}.
              </p>
              <div className="ai-checkmarks">
                {rec.checks.map((c) => (
                  <span key={c} className="ai-check">{c}</span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="food-card-actions">
              <a
                href="https://www.zomato.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`order-btn zomato-btn ${rec.winner === 'zomato' ? 'recommended' : ''}`}
                id={`order-zomato-${item.id}`}
              >
                <ExternalLink size={13} /> Zomato ₹{z.price}
              </a>
              <a
                href="https://www.swiggy.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`order-btn swiggy-btn ${rec.winner === 'swiggy' ? 'recommended' : ''}`}
                id={`order-swiggy-${item.id}`}
              >
                <ExternalLink size={13} /> Swiggy ₹{s.price}
              </a>
              <button className="compare-btn" onClick={handleCompare} id={`compare-btn-${item.id}`}>
                <GitCompare size={14} /> Compare
              </button>
              <button
                className={`save-btn ${saved ? 'saved' : ''}`}
                onClick={() => setSaved((v) => !v)}
                id={`save-btn-${item.id}`}
                aria-label={saved ? 'Remove from saved' : 'Save deal'}
                title={saved ? 'Saved!' : 'Save deal'}
              >
                <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </article>

      {showModal && (
        <CompareModal item={item} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
