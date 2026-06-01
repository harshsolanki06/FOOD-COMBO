import { useState, useRef, useEffect } from 'react';
import { Heart, ExternalLink, Star, Clock, Sparkles, TrendingDown } from 'lucide-react';
import { useToast } from './Toast';

export default function FoodCard({ item, index }) {
  const [saved, setSaved] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const { addToast } = useToast();

  // Intersection Observer for reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSave = () => {
    setSaved(!saved);
    if (!saved) {
      addToast({
        title: 'Added to Saved!',
        message: `${item.dish} has been saved`,
        type: 'success',
      });
    }
  };

  const getBestPlatform = () => {
    const { zomato, swiggy } = item.platforms;
    if (zomato.price < swiggy.price) return 'zomato';
    if (swiggy.price < zomato.price) return 'swiggy';
    return zomato.rating >= swiggy.rating ? 'zomato' : 'swiggy';
  };

  const bestPlatform = getBestPlatform();

  // Calculate savings
  const priceDiff = Math.abs(
    item.platforms.zomato.price - item.platforms.swiggy.price
  );

  return (
    <div
      ref={cardRef}
      className="food-card"
      style={{
        animationDelay: `${index * 0.12}s`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.98)',
        transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.08}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.08}s`,
      }}
      id={`food-card-${item.id}`}
    >
      <div className="food-card-inner">
        {/* Image */}
        <div className="food-card-image">
          <img src={item.image} alt={item.dish} loading="lazy" />
          <span className="food-card-badge best-value">
            ✓ Best Value
          </span>
        </div>

        {/* Body */}
        <div className="food-card-body">
          <div className="food-card-top">
            <div>
              <div className="food-card-restaurant">{item.restaurant}</div>
              <h3 className="food-card-name">
                {item.dish}
                {priceDiff > 0 && (
                  <span className="savings-badge">
                    <TrendingDown size={10} />
                    Save ₹{priceDiff}
                  </span>
                )}
              </h3>
            </div>
            <div className={`food-card-veg ${item.isVeg ? 'veg' : 'non-veg'}`}></div>
          </div>

          {/* Price Comparison Table */}
          <div className="price-comparison">
            <div className="price-row header">
              <div>Platform</div>
              <div>Price</div>
              <div>Rating</div>
              <div>Time</div>
            </div>
            <div className={`price-row ${bestPlatform === 'zomato' ? 'best' : ''}`}>
              <div className="app-name">
                <span className="app-dot zomato"></span>
                Zomato
              </div>
              <div className={`price ${bestPlatform === 'zomato' ? 'cheapest' : ''}`}>
                ₹{item.platforms.zomato.price}
              </div>
              <div className="rating">
                <Star size={12} className="star" fill="currentColor" />
                {item.platforms.zomato.rating}
              </div>
              <div className="time">
                <Clock size={12} style={{ marginRight: 4 }} />
                {item.platforms.zomato.time}m
              </div>
            </div>
            <div className={`price-row ${bestPlatform === 'swiggy' ? 'best' : ''}`}>
              <div className="app-name">
                <span className="app-dot swiggy"></span>
                Swiggy
              </div>
              <div className={`price ${bestPlatform === 'swiggy' ? 'cheapest' : ''}`}>
                ₹{item.platforms.swiggy.price}
              </div>
              <div className="rating">
                <Star size={12} className="star" fill="currentColor" />
                {item.platforms.swiggy.rating}
              </div>
              <div className="time">
                <Clock size={12} style={{ marginRight: 4 }} />
                {item.platforms.swiggy.time}m
              </div>
            </div>
          </div>

          {/* AI Recommendation — Premium Card */}
          <div className="ai-recommendation">
            {/* Floating background orbs */}
            <div className="ai-orb ai-orb-1" />
            <div className="ai-orb ai-orb-2" />

            {/* Header: icon + label + badge */}
            <div className="ai-recommendation-header">
              <div className="ai-icon">
                <Sparkles size={14} />
              </div>

              <div className="ai-recommendation-label">
                <span className="ai-recommendation-title">Smart AI Recommendation</span>
                <span className="ai-recommendation-subtitle">Powered by AI · Updated live</span>
              </div>

              <span className="ai-badge">AI Powered</span>
            </div>

            {/* Divider */}
            <div className="ai-recommendation-divider" />

            <p>{item.aiRecommendation}</p>
          </div>

          {/* Actions */}
          <div className="food-card-actions">
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              className="order-btn zomato-btn"
              id={`order-zomato-${item.id}`}
            >
              Zomato <ExternalLink size={14} />
            </a>
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="order-btn swiggy-btn"
              id={`order-swiggy-${item.id}`}
            >
              Swiggy <ExternalLink size={14} />
            </a>
            <button
              className={`save-btn ${saved ? 'saved' : ''}`}
              onClick={handleSave}
              id={`save-btn-${item.id}`}
              aria-label="Save item"
            >
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
