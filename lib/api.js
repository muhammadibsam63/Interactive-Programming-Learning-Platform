// Frontend -> Express backend (backend/ folder, deployed separately).
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://codeverse-x-backend.vercel.app';
export const apiFetch = (path, opts = {}) => fetch(`${API_URL}${path}`, { credentials: 'include', ...opts });
