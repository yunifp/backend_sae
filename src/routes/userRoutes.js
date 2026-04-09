const express = require('express');
const router = express.Router();
const { 
  getUsers, 
  createUser, 
  updateUser, 
  deleteUser 
} = require('../controllers/userController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

// PROTEKSI GLOBAL: Semua rute di file ini wajib Login & SUPERADMIN
router.use(verifyToken);
router.use(requireRole(['SUPERADMIN'])); 

// Rute Manajemen User
router.get('/', getUsers);            // Ambil semua user
router.post('/', createUser);          // Tambah user baru (hashing dilakukan di controller)
router.put('/:id', updateUser);        // Edit user (termasuk proteksi downgrade superadmin)
router.delete('/:id', deleteUser);     // Hapus user (termasuk proteksi hapus diri sendiri & superadmin)

module.exports = router;