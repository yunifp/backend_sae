const express = require('express');
const router = express.Router();
const { getAdvantageSettings, updateAdvantageSettings } = require('../controllers/advantageController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'public/uploads/advantage',
  filename: (req, file, cb) => {
    cb(null, 'adv-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.get('/', getAdvantageSettings);
router.put('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), upload.single('image'), updateAdvantageSettings);

module.exports = router;