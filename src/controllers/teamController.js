const prisma = require('../config/db');

const getTeams = async (req, res) => {
  try {
    const teams = await prisma.team.findMany({ 
      orderBy: { createdAt: 'desc' } 
    });
    // Selalu pastikan mengirim array, meskipun kosong
    res.status(200).json(Array.isArray(teams) ? teams : []);
  } catch (error) {
    // Kirim status 500 dan array kosong agar frontend tidak crash saat .map()
    console.error(error);
    res.status(500).json([]); 
  }
};

const createTeam = async (req, res) => {
  try {
    const { name, role, description, instagram, facebook, twitter } = req.body;
    const image = req.file ? `/uploads/team/${req.file.filename}` : '';
    
    const newMember = await prisma.team.create({
      data: { name, role, description, image, instagram, facebook, twitter }
    });
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTeam = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.team.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Anggota tim dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTeams, createTeam, deleteTeam };