const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const moviesRoutes = require('./routes/movies');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));

// Render usa esta ruta para saber si el servicio está vivo.
app.get('/health', (req, res) => res.json({ ok: true }));

// Rutas de Leo (pendientes):
app.use('/auth', require('./routes/auth'));
app.use('/favorites', require('./routes/favorites'));
app.use('/movies', moviesRoutes);

app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

// Manejador de errores: siempre responde { message } (el frontend lo lee así).
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: err.message || 'Error interno del servidor' });
});

module.exports = app;
