import { useState, useEffect } from 'react';
import { Star, Clock, Trophy } from 'lucide-react';

/**
 * FoodBattle — side-by-side glass duel card.
 * Reveals winner with glow animation after 1.2 s.
 */
export default function FoodBattle({ item, onClick }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const { zomato: z, swiggy: s } = item.platforms;
  const savings = Math.abs(z.price - s.price);

  // Weighted winner
  const score = (price, rating, time) => {
    const mp = Math.max(z.price, s.price) || 1;
    const mt = Math.max(z.time,  s.time)  || 1;
    return ((mp - price) / mp) * 0.45 + (rating / 5) * 0.35 + ((mt - time) / mt) * 0.20;
  };

  const zScore = score(z.price, z.rating, z.time);
  const sScore = score(s.price, s.rating, s.time);
  const winner = zScore >= sScore ? 'zomato' : 'swiggy';
  const winnerLabel = winner === 'zomato' ? 'Zomato' : 'Swiggy';

  const categoryEmojis = {
    Burger: '🍔', Pizza: '🍕', Biryani: '🍛', Momos: '🥟',
    Wraps: '🌯', Desserts: '🧇', Beverages: '☕', Indian: '🍲', Chinese: '🥡',
  };

  const emoji = categoryEmojis[item.category] || '🍽️';

  return (
    <div className="food-battle-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}
      id={`battle-${item.id}`}>

      <div className="battle-header">
        <span className="battle-emoji">{emoji}</span>
        <span className="battle-title">{item.dish}</span>
        <span className="battle-vs">VS</span>
      </div>

      <div className="battle-platforms">
        {/* Zomato */}
        <div className={`battle-platform ${revealed && winner === 'zomato' ? 'winner' : ''}`}>
          {revealed && winner === 'zomato' && (
            <div className="winner-crown-badge">🏆 Winner</div>
          )}
          <div className="battle-platform-name zomato-name">Zomato</div>
          <div className="battle-price">₹{z.price}</div>
          <div className="battle-time"><Clock size={11} />{z.time} min</div>
          <div className="battle-rating"><Star size={11} style={{ color: '#F59E0B' }} fill="#F59E0B" />{z.rating}</div>
        </div>

        {/* Swiggy */}
        <div className={`battle-platform ${revealed && winner === 'swiggy' ? 'winner' : ''}`}>
          {revealed && winner === 'swiggy' && (
            <div className="winner-crown-badge">🏆 Winner</div>
          )}
          <div className="battle-platform-name swiggy-name">Swiggy</div>
          <div className="battle-price">₹{s.price}</div>
          <div className="battle-time"><Clock size={11} />{s.time} min</div>
          <div className="battle-rating"><Star size={11} style={{ color: '#F59E0B' }} fill="#F59E0B" />{s.rating}</div>
        </div>
      </div>

      <div className="battle-winner-bar">
        {revealed ? (
          <>
            <Trophy size={14} />
            <strong>{winnerLabel}</strong>
            <span>wins{savings > 0 ? ` · saves ₹${savings}` : ''}</span>
          </>
        ) : (
          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Calculating winner…</span>
        )}
      </div>
    </div>
  );
}
