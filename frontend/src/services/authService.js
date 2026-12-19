import api, { USE_MOCK } from './api';
import { mockUser } from './mockData';

// Responsable del backend: Leo. Rutas según el contrato de API.
export async function login(email, password) {
  if (USE_MOCK) return { token: 'mock-token', user: { ...mockUser, email } };
  const { data } = await api.post('/auth/login', { email, password });
  return data; 
}

export async function register(name, email, password) {
  if (USE_MOCK) return { token: 'mock-token', user: { ...mockUser, name, email } };
  const { data } = await api.post('/auth/register', { name, email, password });
  return data; // 
}

export async function getMe() {
  if (USE_MOCK) return { user: mockUser };
  const { data } = await api.get('/auth/me');
  return data; 
}
