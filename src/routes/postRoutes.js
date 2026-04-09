const express = require('express');
const { 
  getAllPosts, 
  getPostById, 
  getPostBySlug,
  createPost, 
  updatePost, 
  deletePost 
} = require('../controllers/postController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const uploadPost = require('../middlewares/uploadPostMiddleware');

const router = express.Router();

router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.get('/slug/:slug', getPostBySlug);

router.post('/', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadPost.single('image'), createPost);
router.put('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), uploadPost.single('image'), updatePost);
router.delete('/:id', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), deletePost);

module.exports = router;