const express = require('express');
const router = express.Router();
const { getAboutSettings, updateAboutSettings } = require('../controllers/aboutController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const uploadAbout = require('../middlewares/uploadAboutMiddleware');

router.get('/', getAboutSettings);
router.put('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadAbout, updateAboutSettings);

module.exports = router;