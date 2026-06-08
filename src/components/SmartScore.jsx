import { useEffect, useState, useRef } from 'react';

/**
 * SmartScore — animated score bar for a single platform.
 * Shows two rows (Zomato vs Swiggy) with animated fill bars and score numbers.
 */

function computeScore(price, rating, time, discount, allPrices, allTimes) {
  const maxPrice = Math.max(...allPrices) || 1;
  const maxTime  = Math.max(...allTimes)  || 1;

  // Lower price = higher score, faster = higher score
  const priceScore    = ((maxPrice - price) / maxPrice)       * 35;
  const speedScore    = ((maxTime  - time)  / maxTime)        * 25;
  const ratingScore   = ((rating - 3) / 2)                   * 25; // scale 3–5 → 0–25
  const discountScore = (Math.min(discount || 0, 50) / 50)   * 15;

  return Math.round(Math.max(0, Math.min(100, priceScore + speedScore + ratingScore + discountScore)));
}

function ScoreBar({ platform, name, score, isWinner }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimated(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const tier = score >= 80 ? 'high' : score >= 60 ? 'medium' : 'low';

  return (
    <div ref={ref} style={{ marginBottom: 8 }}>
      <div className="score-platform-row">
        <span className="score-platform-name">
          <span className={`app-dot ${platform}`} style={{
            width: 7, height: 7, borderRadius: '50%', display: 'inline-block',
            marginRight: 6, verticalAlign: 'middle',
            background: platform === 'zomato' ? 'var(--zomato)' : 'var(--swiggy)'
          }} />
          {name}
          {isWinner && (
            <span style={{
              marginLeft: 6, fontSize: '0.62rem', fontWeight: 800,
              color: 'var(--primary)', background: 'var(--primary-glow-sm)',
              borderRadius: 99, padding: '1px 6px'
            }}>BEST</span>
          )}
        </span>
        <span className={`score-value ${tier}`} style={{
          color: tier === 'high' ? 'var(--primary)' : tier === 'medium' ? 'var(--warning)' : 'var(--danger)'
        }}>{score}/100</span>
      </div>
      <div className="score-bar-bg">
        <div
          className={`score-bar-fill ${tier}`}
          style={{ width: animated ? `${score}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function SmartScore({ platforms }) {
  const { zomato: z, swiggy: s } = platforms;

  const allPrices = [z.price, s.price];
  const allTimes  = [z.time,  s.time];

  const zScore = computeScore(z.price, z.rating, z.time, z.discount || 0, allPrices, allTimes);
  const sScore = computeScore(s.price, s.rating, s.time, s.discount || 0, allPrices, allTimes);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px 14px',
      marginBottom: 12,
    }}>
      <div style={{
        fontSize: '0.68rem', fontWeight: 800, color: 'var(--primary)',
        textTransform: 'uppercase', letterSpacing: '0.08em',
        marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span>⚡</span> Smart Food Score™
      </div>
      <ScoreBar platform="zomato" name="Zomato" score={zScore} isWinner={zScore >= sScore} />
      <ScoreBar platform="swiggy" name="Swiggy" score={sScore} isWinner={sScore > zScore} />
    </div>
  );
}

export { computeScore };
