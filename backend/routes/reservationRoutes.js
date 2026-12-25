const express = require('express');
const { protect } = require('../middleware/auth');
const c = require('../controllers/reservationController');

const router = express.Router();
router.get('/', protect, c.list);
router.get('/:id', protect, c.details);
router.post('/', protect, c.create);
router.put('/:id', protect, c.update);
router.delete('/:id', protect, c.remove);

module.exports = router;