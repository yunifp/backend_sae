const express = require('express');
const { 
  getAllProjects, 
  getProjectById, 
  createProject, 
  updateProject, 
  deleteProject 
} = require('../controllers/projectController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getAllProjects);
router.get('/:id', getProjectById);

router.post(
  '/', 
  verifyToken, 
  requireRole(['ADMIN', 'SUPERADMIN']), 
  upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'gallery', maxCount: 5 }]), 
  createProject
);

router.put(
  '/:id', 
  verifyToken, 
  requireRole(['ADMIN', 'SUPERADMIN']), 
  upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'gallery', maxCount: 5 }]), 
  updateProject
);

router.delete('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), deleteProject);

module.exports = router;