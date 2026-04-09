const express = require('express');
const router = express.Router();
const { getAllFaqs, createFaq, updateFaq, deleteFaq } = require('../controllers/faqController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

// Public: Mengambil semua FAQ untuk ditampilkan di web
router.get('/', getAllFaqs);

// Admin Only: Manajemen FAQ
router.post('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), createFaq);
router.put('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), updateFaq);
router.delete('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), deleteFaq);

module.exports = router;