import { useState } from 'react';
import { Zap, IndianRupee } from 'lucide-react';

/**
 * HungerBudgetBar — mode selector bar shown below the hero search.
 * Props:
 *   hungerMode   {boolean}
 *   setHungerMode
 *   budgetMode   {boolean}
 *   setBudgetMode
 *   budgetAmount {number}
 *   setBudgetAmount
 */
export default function HungerBudgetBar({
  hungerMode, setHungerMode,
  budgetMode, setBudgetMode,
  budgetAmount, setBudgetAmount,
}) {
  const toggleHunger = () => {
    setHungerMode((v) => !v);
    if (budgetMode) setBudgetMode(false);
  };

  const toggleBudget = () => {
    setBudgetMode((v) => !v);
    if (hungerMode) setHungerMode(false);
  };

  return (
    <div className="hunger-budget-bar" id="hunger-budget-bar">

      {/* Divider label */}
      <span style={{
        fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)',
        textTransform: 'uppercase', letterSpacing: '0.08em', flexShrink: 0,
      }}>
        Quick Mode
      </span>

      {/* Hunger Mode */}
      <button
        className={`mode-pill ${hungerMode ? 'active-hunger' : ''}`}
        onClick={toggleHunger}
        id="hunger-mode-btn"
        aria-pressed={hungerMode}
      >
        <Zap size={16} />
        {hungerMode ? "I'm Very Hungry 🔥" : 'I\'m Very Hungry'}
      </button>

      {/* Budget Mode */}
      <button
        className={`mode-pill ${budgetMode ? 'active-budget' : ''}`}
        onClick={toggleBudget}
        id="budget-mode-btn"
        aria-pressed={budgetMode}
      >
        <IndianRupee size={15} />
        {budgetMode ? 'Budget Mode ✓' : 'Budget Mode'}
      </button>

      {/* Budget amount input (only when budget mode is on) */}
      {budgetMode && (
        <div className="budget-input-wrap" id="budget-input-wrap">
          <span>₹</span>
          <input
            type="number"
            id="budget-amount-input"
            value={budgetAmount}
            onChange={(e) => setBudgetAmount(Number(e.target.value))}
            min={50}
            max={2000}
            step={50}
            placeholder="200"
            aria-label="Maximum budget in rupees"
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>max</span>
        </div>
      )}

      {/* Mode description */}
      {hungerMode && (
        <span style={{ fontSize: '0.78rem', color: 'rgba(252,165,165,0.8)' }}>
          Results sorted by ⚡ fastest delivery
        </span>
      )}

      {budgetMode && (
        <span style={{ fontSize: '0.78rem', color: 'var(--primary)', opacity: 0.8 }}>
          Showing meals under ₹{budgetAmount}
        </span>
      )}
    </div>
  );
}
