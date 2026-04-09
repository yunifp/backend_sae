const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = 'public/uploads/about';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'about-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const uploadAbout = multer({ storage: storage });

// Eksport untuk dua field spesifik
module.exports = uploadAbout.fields([
  { name: 'imageTop', maxCount: 1 },
  { name: 'imageBottom', maxCount: 1 }
]);