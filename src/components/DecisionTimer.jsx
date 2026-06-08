import { useState } from 'react';
import { Zap, X, ExternalLink } from 'lucide-react';

/**
 * DecisionTimer — slides up from bottom of search results page
 * 3 seconds after results load. Shows best deal and CTA to order.
 */
export default function DecisionTimer({ item, onDismiss }) {
  if (!item) return null;

  const { zomato: z, swiggy: s } = item.platforms;
  const savings = Math.abs(z.price - s.price);
  const winner  = z.price <= s.price ? 'Zomato' : 'Swiggy';
  const winnerUrl = winner === 'Zomato' ? 'https://www.zomato.com' : 'https://www.swiggy.com';
  const bestPrice = Math.min(z.price, s.price);

  return (
    <div className="decision-timer" id="decision-timer" role="alert">
      <div className="timer-content">
        <div className="timer-icon">
          <Zap size={20} />
        </div>
        <div className="timer-text-wrap">
          <div className="timer-title">⚡ Best Deal Found!</div>
          <div className="timer-subtitle">
            Order <strong style={{ color: 'var(--primary)' }}>{item.dish}</strong> on{' '}
            <strong>{winner}</strong> at ₹{bestPrice}
            {savings > 0 && ` · Save ₹${savings}`}
          </div>
        </div>
      </div>

      <a
        href={winnerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="timer-cta"
        id="timer-order-btn"
      >
        Order Now <ExternalLink size={14} />
      </a>

      <button className="timer-close" onClick={onDismiss} aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  );
}
