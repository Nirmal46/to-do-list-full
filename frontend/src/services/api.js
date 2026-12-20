const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5001/api').replace(/\/$/, '');
export function setToken(token) { if (token) sessionStorage.setItem('taskflow_token', token); else sessionStorage.removeItem('taskflow_token'); }
export async function api(path, options = {}) {
  const token = sessionStorage.getItem('taskflow_token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try { response = await fetch(`${API_URL}${path}`, { ...options, headers }); }
  catch { throw new Error('Unable to reach the server. Check your connection and API URL.'); }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && path !== '/auth/login' && path !== '/auth/signup') {
      setToken(null);
      window.dispatchEvent(new Event('taskflow:unauthorized'));
    }
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
}
export { API_URL };
