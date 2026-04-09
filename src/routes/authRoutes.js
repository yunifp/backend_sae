const express = require('express');
const router = express.Router();
const { 
  login, 
  register, 
  sendResetOtp, 
  resetPasswordWithOtp 
} = require('../controllers/authController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

// Rute Publik (Bisa diakses tanpa login)
router.post('/login', login);
router.post('/forgot-password-send', sendResetOtp);
router.post('/forgot-password-verify', resetPasswordWithOtp);

// Rute Terproteksi (Hanya Superadmin yang bisa mendaftarkan user baru secara manual)
router.post('/register', verifyToken, requireRole(['SUPERADMIN']), register);

module.exports = router;