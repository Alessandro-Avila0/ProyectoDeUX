require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

async function start() {
  // Conexión a MongoDB (Leo). Si no hay MONGODB_URI, el servidor arranca igual
  // para poder probar las rutas de películas.
  if (process.env.MONGODB_URI) {
    const mongoose = require('mongoose');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado');
  } else {
    console.warn('MONGODB_URI no definido: arrancando sin base de datos');
  }
  app.listen(PORT, () => console.log(`API escuchando en el puerto ${PORT}`));
}

start().catch((err) => {
  console.error('No se pudo iniciar el servidor:', err.message);
  process.exit(1);
});
