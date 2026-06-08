import { useNavigate } from 'react-router-dom';

const COMBOS = [
  {
    id: 'movie-night',
    emoji: '🎬',
    title: 'Movie Night',
    subtitle: 'Cozy in for the perfect binge session',
    items: ['Cheese Burst Pizza', 'Chicken Momos', 'Cold Coffee'],
    swiggyTotal: 667,
    zomatoTotal: 747,
    searches: ['cheese burst', 'chicken momos', 'cold coffee'],
  },
  {
    id: 'date-night',
    emoji: '💑',
    title: 'Date Night',
    subtitle: 'Impress with fine flavours at home',
    items: ['Truffle Mushroom Pizza', 'Brownie Blast Sundae', 'Cafe Latte'],
    swiggyTotal: 718,
    zomatoTotal: 808,
    searches: ['truffle mushroom', 'brownie', 'cafe latte'],
  },
  {
    id: 'office-lunch',
    emoji: '💼',
    title: 'Office Lunch',
    subtitle: 'Quick, filling, and budget-friendly',
    items: ['Paneer Biryani', 'Veg Wrap', 'Masala Chai'],
    swiggyTotal: 437,
    zomatoTotal: 487,
    searches: ['paneer biryani', 'paneer wrap', 'masala chai'],
  },
  {
    id: 'party-pack',
    emoji: '🎉',
    title: 'Party Pack',
    subtitle: 'Feed the whole squad in style',
    items: ['Veg Whopper', 'Zinger Burger', 'Farmhouse Pizza', 'Veg Momos'],
    swiggyTotal: 856,
    zomatoTotal: 966,
    searches: ['veg whopper', 'zinger burger', 'farmhouse', 'veg momos'],
  },
];

export default function ComboFinder() {
  const navigate = useNavigate();

  const handleSearch = (combo) => {
    navigate(`/search?q=${encodeURIComponent(combo.searches[0])}`);
  };

  return (
    <div className="combo-grid">
      {COMBOS.map((combo, i) => {
        const savings = combo.zomatoTotal - combo.swiggyTotal;
        const cheaper = savings > 0 ? 'Swiggy' : 'Zomato';
        const savingsAmt = Math.abs(savings);

        return (
          <div
            key={combo.id}
            className="combo-card"
            id={`combo-${combo.id}`}
            onClick={() => handleSearch(combo)}
            style={{ cursor: 'pointer', animationDelay: `${i * 0.08}s` }}
          >
            <div className="combo-header">
              <span className="combo-emoji">{combo.emoji}</span>
              <div>
                <div className="combo-title">{combo.title}</div>
                <div className="combo-subtitle">{combo.subtitle}</div>
              </div>
            </div>

            <div className="combo-items">
              {combo.items.map((item) => (
                <span key={item} className="combo-item-tag">
                  {item}
                </span>
              ))}
            </div>

            <div className="combo-prices">
              <div className="combo-platform-price">
                <div className="combo-platform-name z">Zomato</div>
                <div className="combo-platform-total">₹{combo.zomatoTotal}</div>
              </div>
              <div className="combo-platform-price">
                <div className="combo-platform-name s">Swiggy</div>
                <div className="combo-platform-total">₹{combo.swiggyTotal}</div>
              </div>
            </div>

            <div className="combo-savings-row">
              <span>💚</span>
              <span>Order on {cheaper} — Save ₹{savingsAmt}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
