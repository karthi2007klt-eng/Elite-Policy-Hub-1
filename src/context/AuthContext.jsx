import { createContext, useContext, useEffect, useState } from 'react';
import { customerLogin, registerCustomer, fetchMe, fetchMyPolicies, fetchMyClaims } from '../api/customerApi';

const AuthContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

function nameFromEmail(email) {
  const local = email.split('@')[0] || 'Customer';
  return local
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON('epx_user', null));
  const [token, setToken] = useState(() => localStorage.getItem('epx_token'));
  const [loginOpen, setLoginOpen] = useState(false);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    if (user) saveJSON('epx_user', user);
    else localStorage.removeItem('epx_user');
  }, [user]);
  useEffect(() => {
    if (token) localStorage.setItem('epx_token', token);
    else localStorage.removeItem('epx_token');
  }, [token]);

  // Fetch the logged-in customer's real policies from the Django backend
  // whenever the token or user changes (login, logout, refresh).
  useEffect(() => {
    async function loadPolicies() {
      if (!token || !user) {
        setPolicies([]);
        return;
      }
      try {
        const data = await fetchMyPolicies(token, user.id);
        setPolicies(data);
      } catch (err) {
        console.error('Failed to load policies', err);
        setPolicies([]);
      }
    }
    loadPolicies();
  }, [token, user]);

  // Fetch the logged-in customer's real claims from the Django backend
  // whenever the token or user changes (login, logout, refresh).
  useEffect(() => {
    async function loadClaims() {
      if (!token || !user) {
        setClaims([]);
        return;
      }
      try {
        const data = await fetchMyClaims(token, user.id);
        setClaims(data);
      } catch (err) {
        console.error('Failed to load claims', err);
        setClaims([]);
      }
    }
    loadClaims();
  }, [token, user]);

  // Real login against the Django backend. Throws on bad credentials so the
  // login modal can show the error inline.
  const login = async (username, password) => {
    const data = await customerLogin(username, password);
    const me = await fetchMe(data.access);
    setToken(data.access);
    setUser({ name: me.username, email: me.email, id: me.id, memberSince: 'Jul 2026' });
    setLoginOpen(false);
    return me;
  };

  // Creates a new account and logs the customer straight in. Throws with a
  // clear message on validation failure (duplicate username, weak password).
  const register = async (username, email, password) => {
    const data = await registerCustomer(username, email, password);
    setToken(data.access);
    setUser({ name: data.user.username, email: data.user.email, id: data.user.id, memberSince: 'Jul 2026' });
    setLoginOpen(false);
    return data.user;
  };

  const addPolicy = (policy) => setPolicies((prev) => [policy, ...prev]);

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const updateProfile = (updates) => setUser((prev) => (prev ? { ...prev, ...updates } : prev));

  const addClaim = (claim) => {
    const id = `CLM-${Math.floor(90000 + Math.random() * 9999)}`;
    setClaims((prev) => [
      { id, dateFiled: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), status: 'Pending', ...claim },
      ...prev,
    ]);
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    updateProfile,
    policies,
    claims,
    addClaim,
    addPolicy,
    loginOpen,
    openLogin: () => setLoginOpen(true),
    closeLogin: () => setLoginOpen(false),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
