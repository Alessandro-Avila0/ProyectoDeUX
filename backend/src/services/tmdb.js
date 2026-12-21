const axios = require('axios');

// Único lugar que habla con TMDB. La app móvil nunca llama a TMDB directo.
const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 10000,
  params: { language: 'es-MX' },
});

tmdb.interceptors.request.use((config) => {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw Object.assign(new Error('Falta TMDB_API_KEY en el servidor'), { status: 500 });
  // Acepta la "API Key" (v3) o el "Read Access Token" (v4, empieza con eyJ).
  if (key.startsWith('eyJ')) config.headers.Authorization = `Bearer ${key}`;
  else config.params = { ...config.params, api_key: key };
  return config;
});

async function get(path, params) {
  try {
    const { data } = await tmdb.get(path, { params });
    return data;
  } catch (err) {
    if (!axios.isAxiosError(err)) throw err; // p. ej. falta la clave
    const status = err.response?.status;
    if (status === 404) throw Object.assign(new Error('Película no encontrada'), { status: 404 });
    if (status === 401) throw Object.assign(new Error('La clave de TMDB no es válida'), { status: 500 });
    throw Object.assign(new Error('No se pudo obtener información de TMDB'), { status: 502 });
  }
}

const list = (path, page = 1) => get(path, { page, region: 'MX' });

module.exports = {
  nowPlaying: (page) => list('/movie/now_playing', page),
  upcoming: (page) => list('/movie/upcoming', page),
  topRated: (page) => list('/movie/top_rated', page),
  search: (query, page = 1) => get('/search/movie', { query, page }),
  detail: (id) =>
    get(`/movie/${id}`, {
      append_to_response: 'videos,images',
      // Videos e imágenes en español y, si no hay, en inglés o sin idioma.
      include_video_language: 'es,en,null',
      include_image_language: 'es,en,null',
    }),
};
