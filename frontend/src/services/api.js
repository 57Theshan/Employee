import axios from 'axios';

const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/employees';

const api = axios.create({
  baseURL: base
});

export default api;
