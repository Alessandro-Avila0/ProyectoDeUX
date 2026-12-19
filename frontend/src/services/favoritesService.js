import api, { USE_MOCK } from './api';

// Responsable del backend: Leo.
let mockFavorites = [];

export async function getFavorites() {
  if (USE_MOCK) return mockFavorites;
  const { data } = await api.get('/favorites');
  return data;
}

export async function addFavorite({ movieId, title, posterPath }) {
  if (USE_MOCK) {
    const fav = { movieId, title, posterPath };
    mockFavorites = [...mockFavorites.filter((f) => f.movieId !== movieId), fav];
    return fav;
  }
  const { data } = await api.post('/favorites', { movieId, title, posterPath });
  return data;
}

export async function removeFavorite(movieId) {
  if (USE_MOCK) {
    mockFavorites = mockFavorites.filter((f) => f.movieId !== movieId);
    return { ok: true };
  }
  const { data } = await api.delete(`/favorites/${movieId}`);
  return data;
}
