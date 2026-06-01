import './AuthModal.css';
import { useState, useEffect, useRef, useCallback } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// ── Google "G" logo SVG ────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

// ── Apple logo SVG ─────────────────────────────────────────────────────────
function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 814 1000" aria-hidden="true" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.3-148.9-97.8C27.7 756.6 0 645.4 0 537.8c0-190.8 125.8-291.8 249.5-291.8 66 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
    </svg>
  );
}

// ── Field-level validation ─────────────────────────────────────────────────
function validate(fields) {
  const errors = {};
  if ('name' in fields && fields.name.trim().length < 2)
    errors.name = 'Enter your full name';
  if ('email' in fields && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = 'Enter a valid email address';
  if ('password' in fields) {
    if (fields.password.length < 8)
      errors.password = 'Password must be at least 8 characters';
  }
  if ('confirm' in fields && fields.confirm !== fields.password)
    errors.confirm = 'Passwords do not match';
  return errors;
}

// ── Password strength meter ─────────────────────────────────────────────────
function PasswordStrength({ password }) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 8)  score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = ['Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'];
  const label  = levels[score - 1] || 'Weak';
  const color  = colors[score - 1] || colors[0];

  return (
    <div className="pwd-strength">
      <div className="pwd-bars">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="pwd-bar"
            style={{ background: i <= score ? color : undefined }}
          />
        ))}
      </div>
      <span className="pwd-strength-label" style={{ color }}>{label}</span>
    </div>
  );
}

// ── Main Modal Component ────────────────────────────────────────────────────
export default function AuthModal() {
  const { isAuthOpen, authTab, closeAuth, login, signup, loginWithGoogle, loginWithApple, openAuth } = useAuth();

  const [tab,        setTab]        = useState(authTab);
  const [loading,    setLoading]    = useState(false);
  const [serverErr,  setServerErr]  = useState('');
  const [success,    setSuccess]    = useState(false);
  const [showPwd,    setShowPwd]    = useState(false);
  const [showCfm,    setShowCfm]    = useState(false);
  const [visible,    setVisible]    = useState(false);

  // Form state
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [errors,  setErrors]  = useState({});

  const firstInputRef = useRef(null);

  useEffect(() => { if (isAuthOpen) setTab(authTab); }, [authTab, isAuthOpen]);

  useEffect(() => {
    if (isAuthOpen) {
      requestAnimationFrame(() => setVisible(true));
      setTimeout(() => firstInputRef.current?.focus(), 160);
    } else {
      setVisible(false);
      setTimeout(() => {
        setForm({ name: '', email: '', password: '', confirm: '' });
        setTouched({});
        setErrors({});
        setServerErr('');
        setSuccess(false);
        setLoading(false);
        setShowPwd(false);
        setShowCfm(false);
      }, 300);
    }
  }, [isAuthOpen]);

  useEffect(() => {
    const fieldsToValidate = tab === 'login'
      ? { email: form.email, password: form.password }
      : { name: form.name, email: form.email, password: form.password, confirm: form.confirm };

    const applicable = Object.fromEntries(
      Object.entries(fieldsToValidate).filter(([k]) => touched[k])
    );
    setErrors(validate(applicable));
  }, [form, touched, tab]);

  const touch = (field) => setTouched((t) => ({ ...t, [field]: true }));
  const set   = (field, val) => { setForm((f) => ({ ...f, [field]: val })); setServerErr(''); };

  const switchTab = (t) => {
    setTab(t);
    setForm({ name: '', email: '', password: '', confirm: '' });
    setTouched({});
    setErrors({});
    setServerErr('');
    setSuccess(false);
    setTimeout(() => firstInputRef.current?.focus(), 50);
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setServerErr('');

    const allTouched = tab === 'login'
      ? { email: true, password: true }
      : { name: true, email: true, password: true, confirm: true };
    setTouched(allTouched);

    const fieldsToValidate = tab === 'login'
      ? { email: form.email, password: form.password }
      : { name: form.name, email: form.email, password: form.password, confirm: form.confirm };

    const errs = validate(fieldsToValidate);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      if (tab === 'login') {
        await login(form.email, form.password);
      } else {
        await signup(form.name, form.email, form.password);
      }
      setSuccess(true);
      setTimeout(() => closeAuth(), 900);
    } catch (err) {
      setServerErr(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [tab, form, login, signup, closeAuth]);

  const handleGoogle = useCallback(async () => {
    setLoading(true);
    setServerErr('');
    try {
      await loginWithGoogle();
      setSuccess(true);
      setTimeout(() => closeAuth(), 800);
    } catch (err) {
      setServerErr(err.message);
    } finally {
      setLoading(false);
    }
  }, [loginWithGoogle, closeAuth]);

  const handleApple = useCallback(async () => {
    setLoading(true);
    setServerErr('');
    try {
      await loginWithApple();
      setSuccess(true);
      setTimeout(() => closeAuth(), 800);
    } catch (err) {
      setServerErr(err.message);
    } finally {
      setLoading(false);
    }
  }, [loginWithApple, closeAuth]);

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) closeAuth();
  };

  useEffect(() => {
    if (!isAuthOpen) return;
    const handler = (e) => { if (e.key === 'Escape') closeAuth(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isAuthOpen, closeAuth]);

  if (!isAuthOpen) return null;

  return (
    <div
      className={`auth-backdrop ${visible ? 'auth-backdrop--visible' : ''}`}
      onClick={handleBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={tab === 'login' ? 'Login to FoodCompare' : 'Create your account'}
    >
      <div className={`auth-modal ${visible ? 'auth-modal--visible' : ''}`}>

        {/* ── Close button ── */}
        <button className="auth-close" onClick={closeAuth} aria-label="Close">
          <X size={18} />
        </button>

        {/* ── Brand header ── */}
        <div className="auth-header">
          <div className="auth-logo">🍽️</div>
          <h2 className="auth-title">
            {tab === 'login' ? 'Welcome back' : 'Join FoodCompare'}
          </h2>
          <p className="auth-subtitle">
            {tab === 'login'
              ? 'Sign in to save deals and track your orders'
              : 'Create a free account and start saving on every order'}
          </p>
        </div>

        {/* ── Tab switcher ── */}
        <div className="auth-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'login'}
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => switchTab('login')}
            id="tab-login"
          >
            Login
          </button>
          <button
            role="tab"
            aria-selected={tab === 'signup'}
            className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => switchTab('signup')}
            id="tab-signup"
          >
            Sign Up
          </button>
          <div className={`auth-tab-indicator ${tab === 'signup' ? 'right' : ''}`} />
        </div>

        {/* ── Social SSO buttons ── */}
        <div className="auth-social-row">
          <button
            className="auth-social-btn auth-google-btn"
            onClick={handleGoogle}
            disabled={loading}
            id="auth-google-btn"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <button
            className="auth-social-btn auth-apple-btn"
            onClick={handleApple}
            disabled={loading}
            id="auth-apple-btn"
          >
            <AppleIcon />
            Continue with Apple
          </button>
        </div>

        {/* ── Divider ── */}
        <div className="auth-divider">
          <span>or continue with email</span>
        </div>

        {/* ── Server error ── */}
        {serverErr && (
          <div className="auth-server-error" role="alert">
            <span>⚠️</span> {serverErr}
          </div>
        )}

        {/* ── Success overlay ── */}
        {success && (
          <div className="auth-success" role="status">
            <CheckCircle2 size={40} />
            <p>{tab === 'login' ? 'Welcome back! 🎉' : 'Account created! 🎉'}</p>
          </div>
        )}

        {/* ── Form ── */}
        {!success && (
          <form className="auth-form" onSubmit={handleSubmit} noValidate>

            {tab === 'signup' && (
              <div className={`auth-field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="auth-name">Full Name</label>
                <div className="auth-input-wrap">
                  <User size={16} className="auth-input-icon" />
                  <input
                    ref={firstInputRef}
                    id="auth-name"
                    type="text"
                    placeholder="Rohan Sharma"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    onBlur={() => touch('name')}
                    autoComplete="name"
                    disabled={loading}
                  />
                </div>
                {errors.name && <span className="auth-error-msg">{errors.name}</span>}
              </div>
            )}

            <div className={`auth-field ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="auth-email">Email address</label>
              <div className="auth-input-wrap">
                <Mail size={16} className="auth-input-icon" />
                <input
                  ref={tab === 'login' ? firstInputRef : undefined}
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  onBlur={() => touch('email')}
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
              {errors.email && <span className="auth-error-msg">{errors.email}</span>}
            </div>

            <div className={`auth-field ${errors.password ? 'has-error' : ''}`}>
              <div className="auth-field-row">
                <label htmlFor="auth-password">Password</label>
                {tab === 'login' && (
                  <button type="button" className="auth-forgot" id="auth-forgot-btn">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="auth-input-wrap">
                <Lock size={16} className="auth-input-icon" />
                <input
                  id="auth-password"
                  type={showPwd ? 'text' : 'password'}
                  placeholder={tab === 'login' ? '••••••••' : 'Min. 8 characters'}
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  onBlur={() => touch('password')}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="auth-pwd-toggle"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <span className="auth-error-msg">{errors.password}</span>}
              {tab === 'signup' && <PasswordStrength password={form.password} />}
            </div>

            {tab === 'signup' && (
              <div className={`auth-field ${errors.confirm ? 'has-error' : ''}`}>
                <label htmlFor="auth-confirm">Confirm Password</label>
                <div className="auth-input-wrap">
                  <Lock size={16} className="auth-input-icon" />
                  <input
                    id="auth-confirm"
                    type={showCfm ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    value={form.confirm}
                    onChange={(e) => set('confirm', e.target.value)}
                    onBlur={() => touch('confirm')}
                    autoComplete="new-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="auth-pwd-toggle"
                    onClick={() => setShowCfm((v) => !v)}
                    aria-label={showCfm ? 'Hide password' : 'Show password'}
                    tabIndex={-1}
                  >
                    {showCfm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.confirm && <span className="auth-error-msg">{errors.confirm}</span>}
              </div>
            )}

            <button
              type="submit"
              className={`auth-submit-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
              id="auth-submit-btn"
            >
              {loading ? (
                <span className="auth-spinner" />
              ) : (
                <>
                  {tab === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            {tab === 'signup' && (
              <p className="auth-terms">
                By creating an account you agree to our{' '}
                <a href="#terms">Terms of Service</a> and{' '}
                <a href="#privacy">Privacy Policy</a>.
              </p>
            )}
          </form>
        )}

        {/* ── Switch tab link ── */}
        {!success && (
          <p className="auth-switch">
            {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              className="auth-switch-btn"
              onClick={() => switchTab(tab === 'login' ? 'signup' : 'login')}
              id={`auth-switch-${tab === 'login' ? 'signup' : 'login'}`}
            >
              {tab === 'login' ? 'Sign up free →' : 'Log in →'}
            </button>
          </p>
        )}

        {/* ── Demo hint ── */}
        {tab === 'login' && !success && (
          <div className="auth-demo-hint">
            <Sparkles size={11} />
            Demo: <strong>demo@foodcompare.in</strong> / <strong>demo1234</strong>
          </div>
        )}

      </div>
    </div>
  );
}
