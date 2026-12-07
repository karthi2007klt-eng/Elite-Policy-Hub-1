import { createContext, useContext, useEffect, useState } from 'react';
import { adminLogin as adminLoginRequest } from '../api/adminApi';

const AdminAuthContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AdminAuthProvider({ children }) {
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('epx_admin_token'));
  const [adminUser, setAdminUser] = useState(() => loadJSON('epx_admin_user', null));

  useEffect(() => {
    if (adminToken) localStorage.setItem('epx_admin_token', adminToken);
    else localStorage.removeItem('epx_admin_token');
  }, [adminToken]);

  useEffect(() => {
    if (adminUser) localStorage.setItem('epx_admin_user', JSON.stringify(adminUser));
    else localStorage.removeItem('epx_admin_user');
  }, [adminUser]);

  // Throws on failure (e.g. wrong password, or a non-admin account) so the
  // login page can show the message inline.
  const login = async (username, password) => {
    const data = await adminLoginRequest(username, password);
    setAdminToken(data.access);
    setAdminUser(data.user);
    return data.user;
  };

  const logout = () => {
    setAdminToken(null);
    setAdminUser(null);
  };

  const value = {
    adminToken,
    adminUser,
    isAdminAuthenticated: Boolean(adminToken),
    login,
    logout,
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}
