const router = require('express').Router();
const requireAuth = require('../middleware/auth');
const controller = require('../controllers/favorites');

router.use(requireAuth);
router.get('/', controller.list);
router.post('/', controller.add);
router.delete('/:movieId', controller.remove);

module.exports = router;