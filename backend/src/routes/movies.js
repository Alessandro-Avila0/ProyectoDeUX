const { Router } = require('express');
const requireAuth = require('../middleware/auth');
const tmdb = require('../services/tmdb');

const router = Router();
router.use(requireAuth);

// Deja solo los campos que usa la app (nombres de TMDB).
const pickMovie = (m) => ({
  id: m.id,
  title: m.title,
  overview: m.overview,
  poster_path: m.poster_path,
  backdrop_path: m.backdrop_path,
  vote_average: m.vote_average,
  release_date: m.release_date,
});

const pageOf = (req) => Math.min(Math.max(parseInt(req.query.page, 10) || 1, 1), 500);

const listHandler = (fetcher) => async (req, res) => {
  const data = await fetcher(pageOf(req));
  res.json({
    page: data.page,
    total_pages: data.total_pages,
    results: data.results.map(pickMovie),
  });
};

router.get('/now-playing', listHandler(tmdb.nowPlaying));
router.get('/upcoming', listHandler(tmdb.upcoming));
router.get('/top-rated', listHandler(tmdb.topRated));

// Extra (no está en el contrato todavía): búsqueda por título, ?q=texto
router.get('/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json({ page: 1, total_pages: 0, results: [] });
  const data = await tmdb.search(q, pageOf(req));
  res.json({ page: data.page, total_pages: data.total_pages, results: data.results.map(pickMovie) });
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Id de película inválido' });
  }
  const m = await tmdb.detail(id);
  res.json({
    ...pickMovie(m),
    genres: m.genres,
    runtime: m.runtime,
    tagline: m.tagline,
    videos: (m.videos?.results || [])
      .filter((v) => v.site === 'YouTube')
      .map(({ key, name, site, type }) => ({ key, name, site, type })),
    images: [...(m.images?.backdrops || []), ...(m.images?.posters || [])]
      .slice(0, 20)
      .map(({ file_path, width, height, aspect_ratio }) => ({ file_path, width, height, aspect_ratio })),
  });
});

module.exports = router;
