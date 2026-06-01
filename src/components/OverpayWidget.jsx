import { useState, useEffect, useCallback } from 'react';
import { X, ArrowRight, TrendingDown } from 'lucide-react';

/**
 * OverpayWidget — floating bottom-right alert.
 *
 * Shows automatically when:
 *   a) SearchResultsPage dispatches a custom "overpay" event with { priceDiff, cheaperPlatform, itemName }
 *   b) On non-search pages, shows a demo widget after 2.2 s (only once per session)
 *
 * Dispatching the event from any page:
 *   window.dispatchEvent(new CustomEvent('overpay', {
 *     detail: { priceDiff: 40, cheaperPlatform: 'Swiggy', itemName: 'Butter Chicken' }
 *   }));
 */
export default function OverpayWidget() {
  const [visible, setVisible]   = useState(false);   // controls .show class
  const [hiding, setHiding]     = useState(false);   // controls .hide class (exit animation)
  const [gone, setGone]         = useState(false);   // unmounts after exit
  const [info, setInfo]         = useState({
    priceDiff: 40,
    cheaperPlatform: 'Swiggy',
    itemName: null,
  });

  // ── Listen for real data from SearchResultsPage ──────────────────────────
  useEffect(() => {
    const handleOverpay = (e) => {
      const { priceDiff, cheaperPlatform, itemName } = e.detail || {};
      if (!priceDiff || priceDiff <= 0) return;          // no saving → don't show

      // Reset state so the widget re-appears for new results
      setGone(false);
      setHiding(false);
      setInfo({ priceDiff, cheaperPlatform: cheaperPlatform || 'another platform', itemName });

      // Small delay so the slide-in feels intentional (not instant)
      const t = setTimeout(() => setVisible(true), 900);
      return () => clearTimeout(t);
    };

    window.addEventListener('overpay', handleOverpay);
    return () => window.removeEventListener('overpay', handleOverpay);
  }, []);

  // ── Demo fallback: show once on non-search pages ─────────────────────────
  useEffect(() => {
    const isSearchPage = window.location.search.includes('q=');
    if (isSearchPage) return;                            // SearchResultsPage handles it

    const shown = sessionStorage.getItem('overpay-demo-shown');
    if (shown) return;

    const t = setTimeout(() => {
      sessionStorage.setItem('overpay-demo-shown', '1');
      setVisible(true);
    }, 2200);

    return () => clearTimeout(t);
  }, []);

  // ── Dismiss handler: play exit animation then unmount ────────────────────
  const dismiss = useCallback(() => {
    setHiding(true);
    setVisible(false);
    setTimeout(() => setGone(true), 380);
  }, []);

  if (gone) return null;

  const widgetClass = [
    'overpay-widget',
    visible  ? 'show' : '',
    hiding   ? 'hide' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={widgetClass} id="overpay-widget" role="alert" aria-live="polite">
      <div className="overpay-widget-inner">

        {/* ── Top row: pulse · headline · ✕ ── */}
        <div className="overpay-header">
          <div className="overpay-pulse" />

          <p className="overpay-headline">
            <span className="overpay-emoji">🔥</span>
            You are overpaying{' '}
            {info.itemName ? (
              <>on <strong>{info.itemName}</strong></>
            ) : (
              'right now'
            )}
          </p>

          <button
            className="overpay-close"
            onClick={dismiss}
            aria-label="Dismiss alert"
            id="overpay-dismiss-btn"
          >
            <X size={14} />
          </button>
        </div>

        {/* ── Savings chip ── */}
        <div className="overpay-savings">
          <TrendingDown size={14} style={{ color: '#FF7A45', flexShrink: 0 }} />
          <span className="overpay-savings-label">
            Switch to {info.cheaperPlatform} &amp; save
          </span>
          <span className="overpay-savings-amount">₹{info.priceDiff}</span>
        </div>

        {/* ── CTA ── */}
        <button
          className="overpay-cta"
          id="overpay-cta-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Compare Now <ArrowRight size={14} />
        </button>

      </div>
    </div>
  );
}
