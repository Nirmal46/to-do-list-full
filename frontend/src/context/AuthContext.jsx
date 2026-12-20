import React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { api, setToken } from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener('taskflow:unauthorized', onUnauthorized);
    if (sessionStorage.getItem('taskflow_token')) api('/auth/me').then(data => setUser(data.user)).catch(() => { setToken(null); setUser(null); }).finally(() => setChecking(false));
    else setChecking(false);
    return () => window.removeEventListener('taskflow:unauthorized', onUnauthorized);
  }, []);
  async function login(credentials) { const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }); setToken(data.token); setUser(data.user); }
  async function signup(details) { const data = await api('/auth/signup', { method: 'POST', body: JSON.stringify(details) }); setToken(data.token); setUser(data.user); }
  function logout() { setToken(null); setUser(null); }
  return <AuthContext.Provider value={{ user, checking, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
