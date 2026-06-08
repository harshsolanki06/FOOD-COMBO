import { useState, useEffect } from 'react';
import { TrendingDown, Zap } from 'lucide-react';

const SEED_AMOUNT = 840;
const STORAGE_KEY = 'fc_savings_total';
const ORDERS_KEY  = 'fc_orders_count';
const MONTH_KEY   = 'fc_savings_month';

function getCurrentMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}`;
}

export function addSaving(amount) {
  if (!amount || amount <= 0) return;
  const stored = parseInt(localStorage.getItem(STORAGE_KEY) || SEED_AMOUNT, 10);
  localStorage.setItem(STORAGE_KEY, stored + amount);
  const orders = parseInt(localStorage.getItem(ORDERS_KEY) || '12', 10);
  localStorage.setItem(ORDERS_KEY, orders + 1);
  const month = localStorage.getItem(MONTH_KEY);
  if (month !== getCurrentMonth()) {
    localStorage.setItem(MONTH_KEY, getCurrentMonth());
  }
}

export default function SavingsTracker() {
  const [total,  setTotal]  = useState(SEED_AMOUNT);
  const [orders, setOrders] = useState(12);
  const [avgSaving, setAvgSaving] = useState(70);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Seed if first visit
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, SEED_AMOUNT);
      localStorage.setItem(ORDERS_KEY,  '12');
      localStorage.setItem(MONTH_KEY,   getCurrentMonth());
    }

    const t = parseInt(localStorage.getItem(STORAGE_KEY) || SEED_AMOUNT, 10);
    const o = parseInt(localStorage.getItem(ORDERS_KEY)  || '12', 10);
    setTotal(t);
    setOrders(o);
    setAvgSaving(o > 0 ? Math.round(t / o) : 70);

    // Trigger animation after mount
    setTimeout(() => setAnimated(true), 300);

    // Listen for savings added from search
    const handler = () => {
      setTotal(parseInt(localStorage.getItem(STORAGE_KEY) || SEED_AMOUNT, 10));
      setOrders(parseInt(localStorage.getItem(ORDERS_KEY) || '12', 10));
    };
    window.addEventListener('savings-updated', handler);
    return () => window.removeEventListener('savings-updated', handler);
  }, []);

  return (
    <div className="savings-tracker" id="savings-tracker">
      <span className="savings-tracker-icon">💰</span>

      <div className="savings-tracker-label">You Saved This Month</div>

      <div className="savings-amount" style={{
        opacity: animated ? 1 : 0,
        transform: animated ? 'translateY(0)' : 'translateY(12px)',
        transition: 'all 0.7s cubic-bezier(0.34,1.56,0.64,1)',
      }}>
        ₹{total.toLocaleString('en-IN')}
      </div>

      <div className="savings-period">
        by comparing prices before ordering 🎉
      </div>

      <div className="savings-meta">
        <div className="savings-meta-item">
          <div className="savings-meta-number">{orders}</div>
          <div className="savings-meta-label">Orders Compared</div>
        </div>
        <div className="savings-meta-item">
          <div className="savings-meta-number">₹{avgSaving}</div>
          <div className="savings-meta-label">Avg. Saved / Order</div>
        </div>
        <div className="savings-meta-item">
          <div className="savings-meta-number">2</div>
          <div className="savings-meta-label">Platforms Tracked</div>
        </div>
      </div>
    </div>
  );
}
