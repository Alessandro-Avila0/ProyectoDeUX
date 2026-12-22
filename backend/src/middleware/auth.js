const jwt = require('jsonwebtoken');

// Verifica "Authorization: Bearer <token>" y deja el id del usuario en req.userId.
// Leo: al firmar el token en /auth/login y /auth/register usa
//   jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
// para que este middleware lo entienda.
module.exports = function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Debes iniciar sesión' });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch {
    res.status(401).json({ message: 'Sesión inválida o expirada' });
  }
};
