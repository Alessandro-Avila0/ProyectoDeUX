# CineApp – Proyecto Final UX (UNITEC)

Catálogo de películas (Opción B) con The Movie Database.
Equipo: Alessandro, Leo, David, Juan.

## Estructura

```
frontend/   App móvil (React Native + Expo)
backend/    API (Node.js + Express + MongoDB Atlas)
```

## Correr la app

```bash
cd frontend
npm install
cp .env.example .env     # EXPO_PUBLIC_USE_MOCK=true usa datos de prueba
npx expo start           # escanear el QR con Expo Go
```

## Atomic Design (frontend/src/components)

| Nivel | Componentes |
| --- | --- |
| atoms | AppText, AppButton, AppInput, Poster, Rating, Loader |
| molecules | FormField, ErrorMessage, MovieCard, SearchBar |
| organisms | MovieCarousel, MovieGrid, AuthForm |
| templates | ScreenTemplate |
| pages (`src/pages`) | Login, Register, Home, Detail, Search, Favorites, Profile |

Reglas: usar siempre los colores y espaciados de `src/theme`. Si necesitan un componente nuevo, va en el nivel que corresponda y se exporta en su `index.js`.

## Contrato de API

Todas las rutas con auth usan `Authorization: Bearer <token>`.

| Método | Ruta | Auth | Devuelve |
| --- | --- | --- | --- |
| POST | /auth/register | No | `{ token, user }` |
| POST | /auth/login | No | `{ token, user }` |
| GET | /auth/me | Sí | `{ user }` |
| GET | /movies/now-playing | Sí | `{ results: [...] }` |
| GET | /movies/upcoming | Sí | `{ results: [...] }` |
| GET | /movies/top-rated | Sí | `{ results: [...] }` |
| GET | /movies/:id | Sí | detalle + `videos` + `images` |
| GET | /favorites | Sí | `[{ movieId, title, posterPath }]` |
| POST | /favorites | Sí | favorito creado |
| DELETE | /favorites/:movieId | Sí | `{ ok: true }` |

Las películas usan los nombres de campo de TMDB (`id`, `title`, `poster_path`, `vote_average`, `overview`, `release_date`).

## GitFlow

- `main`: solo versiones entregables (tag `v1.0`).
- `develop`: integración. Todo entra por Pull Request.
- `feature/<nombre>`: una rama por tarea, creada desde `develop`.
- `release/1.0` el domingo; `hotfix/*` para bugs urgentes.

## Generar el APK

```bash
cd frontend
npm i -g eas-cli
eas login
eas build -p android --profile preview
```

## Tecnologías y versiones

| Tecnología | Versión |
| --- | --- |
| Expo SDK | 58 |
| React Native | 0.88.2 |
| React | 19.3.0 |
| React Navigation | 7 |
| axios | 1.x |
| expo-secure-store | 58 |
| Node.js (backend) | completar |
| Express | completar |
| MongoDB Atlas | completar |
