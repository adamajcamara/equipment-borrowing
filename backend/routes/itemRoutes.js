const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const c = require('../controllers/itemController');

const router = express.Router();
router.get('/', protect, c.list);
router.get('/:id', protect, c.details);
router.post('/', protect, adminOnly, c.create);
router.put('/:id', protect, adminOnly, c.update);
router.delete('/:id', protect, adminOnly, c.remove);

module.exports = router;