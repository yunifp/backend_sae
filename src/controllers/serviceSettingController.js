const prisma = require('../config/db');

const getServiceSettings = async (req, res) => {
  try {
    let setting = await prisma.serviceSetting.findFirst();
    if (!setting) {
      setting = await prisma.serviceSetting.create({
        data: {
          title: "Temukan Layanan Spesialis dari Saeboemi Studio",
          description: "Kami hadir untuk memberikan solusi menyeluruh bagi kebutuhan hunian Anda.",
          stats: JSON.stringify([
            { value: "5+", label: "Tahun\nPengalaman", isDark: false },
            { value: "4.8/5", label: "Rating Kepuasan\nPelanggan", isDark: true },
            { value: "50+", label: "Proyek\nSelesai", isDark: false },
            { value: "100%", label: "Transparansi\nAnggaran", isDark: false },
          ])
        }
      });
    }
    res.status(200).json(setting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateServiceSettings = async (req, res) => {
  try {
    const { title, description, stats } = req.body;
    const updated = await prisma.serviceSetting.update({
      where: { id: 1 },
      data: { title, description, stats }
    });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getServiceSettings, updateServiceSettings };