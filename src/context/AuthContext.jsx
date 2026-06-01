import { createContext, useContext, useState, useEffect, useCallback } from 'react';

/**
 * AuthContext — global authentication state
 *
 * Provides:
 *   user          — { name, email, avatar, provider } | null
 *   isAuthOpen    — boolean, controls modal visibility
 *   authTab       — 'login' | 'signup'
 *   login(email, password) → Promise<void>
 *   signup(name, email, password) → Promise<void>
 *   loginWithGoogle() → Promise<void>
 *   loginWithApple()  → Promise<void>
 *   logout()
 *   openAuth(tab?)   — open modal on specific tab
 *   closeAuth()
 *
 * User is persisted in localStorage so sessions survive refresh.
 */

const AuthContext = createContext(null);

// ── Simulated async auth ─────────────────────────────────────────────────────
const FAKE_DELAY = 900;

const DEMO_USERS = [
  { email: 'demo@foodcompare.in', password: 'demo1234', name: 'Demo User' },
];

function generateAvatar(name) {
  const seed = encodeURIComponent(name.trim());
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=FF5A1F&textColor=ffffff&fontSize=40&bold=true`;
}

async function fakeLogin(email, password) {
  await new Promise((r) => setTimeout(r, FAKE_DELAY));
  const demo = DEMO_USERS.find((u) => u.email === email);
  if (demo && demo.password !== password) {
    throw new Error('Incorrect password. Try "demo1234" for the demo account.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please enter a valid email address.');
  }
  const name = demo?.name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return { name, email, avatar: generateAvatar(name), provider: 'email' };
}

async function fakeSignup(name, email, password) {
  await new Promise((r) => setTimeout(r, FAKE_DELAY));
  if (!name.trim() || name.trim().length < 2) throw new Error('Please enter your full name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address.');
  if (password.length < 8) throw new Error('Password must be at least 8 characters.');
  return { name: name.trim(), email, avatar: generateAvatar(name), provider: 'email' };
}

async function fakeGoogleLogin() {
  await new Promise((r) => setTimeout(r, FAKE_DELAY));
  const profiles = [
    { name: 'Rohan Sharma',  email: 'rohan.sharma@gmail.com' },
    { name: 'Priya Mehta',   email: 'priya.mehta@gmail.com' },
    { name: 'Arjun Singh',   email: 'arjun.singh@gmail.com' },
  ];
  const p = profiles[Math.floor(Math.random() * profiles.length)];
  return { ...p, avatar: generateAvatar(p.name), provider: 'google' };
}

async function fakeAppleLogin() {
  await new Promise((r) => setTimeout(r, FAKE_DELAY));
  const profiles = [
    { name: 'Aanya Kapoor',  email: 'aanya.k@icloud.com' },
    { name: 'Dev Patel',     email: 'dev.patel@icloud.com' },
    { name: 'Meera Nair',    email: 'meera.n@icloud.com' },
  ];
  const p = profiles[Math.floor(Math.random() * profiles.length)];
  return { ...p, avatar: generateAvatar(p.name), provider: 'apple' };
}

// ── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user,       setUser]       = useState(() => {
    try { return JSON.parse(localStorage.getItem('fc_user')) || null; }
    catch { return null; }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab,    setAuthTab]    = useState('login');

  useEffect(() => {
    if (user) localStorage.setItem('fc_user', JSON.stringify(user));
    else       localStorage.removeItem('fc_user');
  }, [user]);

  const openAuth  = useCallback((tab = 'login') => { setAuthTab(tab); setIsAuthOpen(true);  }, []);
  const closeAuth = useCallback(()               => setIsAuthOpen(false), []);

  const login = useCallback(async (email, password) => {
    const u = await fakeLogin(email, password);
    setUser(u);
    setIsAuthOpen(false);
  }, []);

  const signup = useCallback(async (name, email, password) => {
    const u = await fakeSignup(name, email, password);
    setUser(u);
    setIsAuthOpen(false);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const u = await fakeGoogleLogin();
    setUser(u);
    setIsAuthOpen(false);
  }, []);

  const loginWithApple = useCallback(async () => {
    const u = await fakeAppleLogin();
    setUser(u);
    setIsAuthOpen(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthOpen(false);
  }, []);

  return (
    <AuthContext.Provider value={{
      user, isAuthOpen, authTab,
      login, signup, loginWithGoogle, loginWithApple, logout,
      openAuth, closeAuth,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
