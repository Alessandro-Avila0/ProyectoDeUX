# Backend

Responsables: **Leo** (auth, favoritos, MongoDB, seguridad) y **Juan** (rutas de películas TMDB, hosting en Render).

Stack: Node.js LTS + Express + MongoDB Atlas. Ver el contrato de API en el README principal.

Para empezar:

```bash
cd backend
npm init -y
npm i express mongoose bcryptjs jsonwebtoken cors helmet express-rate-limit dotenv axios
```

Variables en `backend/.env` (no se sube):

```
PORT=3000
MONGODB_URI=...
JWT_SECRET=...
TMDB_API_KEY=...
```
