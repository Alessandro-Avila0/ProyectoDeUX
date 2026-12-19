
const movie = (id, title, vote_average, poster_path, overview, release_date) => ({
  id, title, vote_average, poster_path, overview, release_date,
  backdrop_path: poster_path,
});

export const mockMovies = [
  movie(1, 'Película de prueba 1', 8.4, null, 'Descripción de prueba de la película 1.', '2026-11-20'),
  movie(2, 'Película de prueba 2', 7.1, null, 'Descripción de prueba de la película 2.', '2026-12-05'),
  movie(3, 'Película de prueba 3', 6.5, null, 'Descripción de prueba de la película 3.', '2027-01-15'),
  movie(4, 'Película de prueba 4', 9.0, null, 'Descripción de prueba de la película 4.', '2025-06-01'),
  movie(5, 'Película de prueba 5', 5.8, null, 'Descripción de prueba de la película 5.', '2026-08-10'),
];

export const mockDetail = (id) => ({
  ...(mockMovies.find((m) => m.id === Number(id)) || mockMovies[0]),
  genres: [{ id: 1, name: 'Acción' }, { id: 2, name: 'Aventura' }],
  runtime: 120,
  videos: [{ key: 'dQw4w9WgXcQ', site: 'YouTube', type: 'Trailer' }],
  images: [],
});

export const mockUser = { id: 'u1', name: 'Usuario de prueba', email: 'prueba@unitec.edu' };
