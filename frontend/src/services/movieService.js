import api, { USE_MOCK } from './api';
import { mockMovies, mockDetail } from './mockData';

// Responsable del backend: Juan. La app NUNCA llama a TMDB directo.
const list = async (path) => {
  if (USE_MOCK) return mockMovies;
  const { data } = await api.get(path);
  return data.results ?? data;
};

export const getNowPlaying = () => list('/movies/now-playing');
export const getUpcoming = () => list('/movies/upcoming');
export const getTopRated = () => list('/movies/top-rated');

export async function getMovieDetail(id) {
  if (USE_MOCK) return mockDetail(id);
  const { data } = await api.get(`/movies/${id}`);
  return data; // detalle + videos + imágenes
}
