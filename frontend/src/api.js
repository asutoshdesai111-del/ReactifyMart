import axios from 'axios';

// Empty string means "same origin" (used in production, where frontend and
// backend are routed from the same Vercel deployment). Local dev overrides
// this via REACT_APP_API_URL in frontend/.env, since the CRA dev server and
// the backend run on separate ports.
export const API_BASE_URL = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
