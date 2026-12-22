const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const requireAuth = require('../middleware/auth');
const controller = require('../controllers/auth');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // vamos a probar 15 min a ver
  limit: 10,                
  message: { message: 'Demasiados intentos, espera unos minutos' },
}); 

router.post('/register', authLimiter, controller.register);
router.post('/login', authLimiter, controller.login);
router.get('/me', requireAuth, controller.me);

module.exports = router;