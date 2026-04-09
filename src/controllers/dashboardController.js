const prisma = require('../config/db');

const getDashboardStats = async (req, res) => {
  try {
    const [totalProjects, activeServices, totalPosts, latestProject] = await Promise.all([
      prisma.project.count(),
      prisma.service.count({ where: { status: "Aktif" } }),
      prisma.post.count(),
      prisma.project.findFirst({
        orderBy: { createdAt: 'desc' },
        // TAMBAHKAN INI AGAR DATA GAMBAR TERBAWA
        include: { images: true } 
      })
    ]);

    res.status(200).json({
      totalProjects,
      activeServices,
      totalPosts,
      latestProject
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };