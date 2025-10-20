import axios, { AxiosError } from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE = process.env.EXPO_PUBLIC_API_BASE || 'http://localhost:4000';
const instance = axios.create({ baseURL: API_BASE, timeout: 15000 });

let isRefreshing = false;
let pending: Array<() => void> = [];

instance.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('accessToken');
  if (token) {
    config.headers = config.headers || {};
    (config.headers as any)['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  (r) => r,
  async (error) => {
    const err = error as AxiosError;
    // Normalize error shape
    const apiError = {
      status: err.response?.status,
      code: (err.response?.data as any)?.error,
      message:
        !err.response ? 'Réseau indisponible' : err.response.status >= 500 ? 'Erreur serveur' : (err.response.data as any)?.error || 'Requête invalide',
    };
    const original = error.config;
    if (err.response?.status === 401 && !(original as any)._retry) {
      original._retry = true;
      if (isRefreshing) {
        await new Promise<void>((resolve) => pending.push(resolve));
      } else {
        isRefreshing = true;
        try {
          const refreshToken = await SecureStore.getItemAsync('refreshToken');
          const deviceId = await SecureStore.getItemAsync('deviceId');
          if (!refreshToken || !deviceId) throw new Error('no refresh');
          const res = await axios.post(`${API_BASE}/auth/refresh`, { refreshToken, deviceId });
          await SecureStore.setItemAsync('accessToken', res.data.accessToken);
          await SecureStore.setItemAsync('refreshToken', res.data.refreshToken);
        } finally {
          isRefreshing = false;
          pending.forEach((r) => r());
          pending = [];
        }
      }
      return instance(original);
    }
    return Promise.reject(apiError);
  }
);

export { instance as http };





