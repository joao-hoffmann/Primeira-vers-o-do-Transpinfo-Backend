const express = require('express');
const router = express.Router();
const routeController = require('../controllers/routeController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, routeController.list);
router.get('/:id', authMiddleware, routeController.getById);

module.exports = router;
