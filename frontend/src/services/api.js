import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK !== 'false';

export const TOKEN_KEY = 'auth_token';

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    (error?.request ? 'No se pudo conectar con el servidor' : error?.message) ||
    'Ocurrió un error inesperado'
  );
}

export default api;
