import axios from 'axios';

const API_URL = 'https://localhost:7139';

const instance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});
console.log("API_URL: "+API_URL)
// Attach token from localStorage on every request (simple approach)
instance.interceptors.request.use(config => {
  try {
    const raw = localStorage.getItem('todo_auth');
    console.log(raw)
    if (raw) {
      const auth = JSON.parse(raw);
      if (auth?.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
      }
    }
  } catch (e) {
    // ignore
  }
  return config;
});

export default instance;