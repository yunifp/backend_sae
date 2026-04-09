const express = require('express');
const router = express.Router();
const { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } = require('../controllers/testimonialController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

router.get('/', getTestimonials);
router.post('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), createTestimonial);
router.put('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), updateTestimonial);
router.delete('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), deleteTestimonial);

module.exports = router;