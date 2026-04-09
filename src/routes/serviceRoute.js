const express = require('express');
const { 
  getAllServices, 
  getServiceById, 
  getServiceBySlug,
  createService, 
  updateService, 
  deleteService 
} = require('../controllers/serviceController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const uploadService = require('../middlewares/uploadServiceMiddleware');

const router = express.Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);
router.get('/slug/:slug', getServiceBySlug);

router.post('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadService.single('image'), createService);
router.put('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadService.single('image'), updateService);
router.delete('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), deleteService);

module.exports = router;