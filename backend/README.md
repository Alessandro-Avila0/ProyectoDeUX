# Backend

Responsables: **Leo** (auth, favoritos, MongoDB, seguridad) y **Juan** (rutas de películas TMDB, hosting en Render).

Stack: Node.js 22 LTS + Express 5 + MongoDB Atlas. Ver el contrato de API en el README principal.

## Correr en local

```bash
cd backend
npm install
cp .env.example .env    # y llenar los valores
npm run dev             # reinicia solo al guardar cambios
```

Variables en `backend/.env` (no se sube):

```
PORT=3000
MONGODB_URI=...
JWT_SECRET=...
TMDB_API_KEY=...        # "API Key" de themoviedb.org -> Settings -> API
```

Sin `MONGODB_URI` el servidor arranca igual (útil para probar solo películas).

## Estructura

```
src/
  server.js            arranca Express y conecta a MongoDB
  app.js               middlewares (helmet, cors, json) y montaje de rutas
  middleware/auth.js   requireAuth: valida el Bearer token y pone req.userId
  services/tmdb.js     único lugar que llama a TMDB
  routes/movies.js     /movies/*            (Juan) ✅
  routes/auth.js       /auth/*              (Leo) pendiente
  routes/favorites.js  /favorites/*         (Leo) pendiente
  models/User.js, models/Favorite.js        (Leo) pendiente
```

Leo: cuando tengas `routes/auth.js` y `routes/favorites.js`, descomenta sus líneas en `src/app.js`.
Firma el token con `jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })`
para que `requireAuth` lo entienda. Los errores se responden como `{ message }`, que es lo que lee el frontend.

## Rutas de películas

Todas piden `Authorization: Bearer <token>`. Aceptan `?page=N`.

| Ruta | Devuelve |
| --- | --- |
| GET /movies/now-playing | `{ page, total_pages, results }` |
| GET /movies/upcoming | `{ page, total_pages, results }` |
| GET /movies/top-rated | `{ page, total_pages, results }` |
| GET /movies/search?q=texto | `{ page, total_pages, results }` (extra) |
| GET /movies/:id | película + `genres`, `runtime`, `videos` (YouTube), `images` |

Cada película trae `id, title, overview, poster_path, backdrop_path, vote_average, release_date`.
Las imágenes se arman en el frontend con `https://image.tmdb.org/t/p/w500` + `poster_path`.

## Hosting en Render

El archivo `render.yaml` en la raíz del repo ya trae la configuración.

1. Entrar a render.com con GitHub → **New → Blueprint** → elegir este repo y la rama `main` (o `develop` mientras se prueba).
2. Render pide los valores secretos: `MONGODB_URI`, `JWT_SECRET`, `TMDB_API_KEY`.
3. En MongoDB Atlas → Network Access, permitir `0.0.0.0/0` (Render no tiene IP fija).
4. Al terminar, la URL queda tipo `https://cineapp-api.onrender.com`. Probar `.../health`.
5. En `frontend/.env`: `EXPO_PUBLIC_API_URL=<esa URL>` y `EXPO_PUBLIC_USE_MOCK=false`.

El plan gratis se duerme tras 15 min sin uso; la primera petición tarda unos 30–50 s en despertar.
