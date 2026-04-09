const express = require('express');
const router = express.Router();
const { getHeroSettings, updateHeroSettings } = require('../controllers/heroController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const uploadHero = require('../middlewares/uploadHeroMiddleware');

// Public access untuk landing page
router.get('/', getHeroSettings);

// Admin only untuk update
router.put('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadHero.single('image'), updateHeroSettings);

module.exports = router;