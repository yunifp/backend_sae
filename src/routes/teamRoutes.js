const express = require('express');
const router = express.Router();
const { getTeams, createTeam, deleteTeam } = require('../controllers/teamController');
const { verifyToken } = require('../middlewares/authMiddleware');
const teamUpload = require('../middlewares/teamUploadMiddleware'); 
// Import khusus team
router.get('/', getTeams);
router.post('/', verifyToken, teamUpload.single('image'), createTeam);
router.delete('/:id', verifyToken, deleteTeam);

module.exports = router;