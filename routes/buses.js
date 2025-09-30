const express = require('express');
const router = express.Router();
const busController = require('../controllers/busController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/nearby', authMiddleware, busController.nearby);
router.get('/:busId/eta', authMiddleware, busController.eta);

module.exports = router;
