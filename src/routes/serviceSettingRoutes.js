const express = require('express');
const router = express.Router();
const { getServiceSettings, updateServiceSettings } = require('../controllers/serviceSettingController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

// Public: Untuk ditampilkan di landing page
router.get('/', getServiceSettings);

// Admin Only: Untuk update konten header dan statistik
router.put('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), updateServiceSettings);

module.exports = router;