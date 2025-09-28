import axios from 'axios';
import { getToken, removeToken } from '../utils/storage';

const API = axios.create({
  baseURL: "http://localhost:3001", // JSON Server endpoint
});

// Example interceptor for auth
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // or AsyncStorage in RN
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
