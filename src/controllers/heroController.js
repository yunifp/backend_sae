const prisma = require('../config/db');

// Ambil data Hero
const getHeroSettings = async (req, res) => {
  try {
    let hero = await prisma.heroSetting.findFirst();
    
    // Jika data kosong, buatkan data default agar frontend tidak error
    if (!hero) {
      hero = await prisma.heroSetting.create({
        data: {
          title: "Wujudkan Rumah Impian Bersama Saeboemi Studio",
          subtitle: "Arsitektur & Konstruksi",
          description: "Kami hadir memberikan layanan Architecture, Construction, dan Interior. Solusi terbaik untuk bangun dan renovasi rumah.",
          location: "Bandung",
          buttonText: "Konsultasi Sekarang",
          buttonLink: "/explore"
        }
      });
    }
    res.status(200).json(hero);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update data Hero
const updateHeroSettings = async (req, res) => {
  try {
    const { title, subtitle, description, location, buttonText, buttonLink } = req.body;
    
    let updateData = {
      title,
      subtitle,
      description,
      location,
      buttonText,
      buttonLink
    };

    // Jika ada file gambar yang diupload
    if (req.file) {
      updateData.imageUrl = `/uploads/hero/${req.file.filename}`;
    }

    const updated = await prisma.heroSetting.update({
      where: { id: 1 },
      data: updateData
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHeroSettings, updateHeroSettings };