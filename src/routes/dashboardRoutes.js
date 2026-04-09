const express = require('express');
const { getDashboardStats } = require('../controllers/dashboardController');
const { verifyToken } = require('../middlewares/authMiddleware');

const router = express.Router();

// Hanya admin yang bisa melihat statistik dashboard
router.get('/stats', verifyToken, getDashboardStats);

module.exports = router;