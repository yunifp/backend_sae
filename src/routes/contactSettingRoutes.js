const express = require('express');
const router = express.Router();
const { getContactSettings, updateContactSettings } = require('../controllers/contactSettingController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'public/uploads/contact',
  filename: (req, file, cb) => cb(null, 'cta-' + Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', getContactSettings);
router.put('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), upload.single('image'), updateContactSettings);

module.exports = router;