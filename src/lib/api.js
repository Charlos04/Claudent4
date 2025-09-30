import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL, timeout: 10000 });
api.interceptors.response.use(r=>r, err=>{
  const msg = err.response?.data?.error || err.message || "Error de red/servidor";
  return Promise.reject(new Error(msg));
});
export default api;
