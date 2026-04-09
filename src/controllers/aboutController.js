const prisma = require('../config/db');

// Ambil data About
const getAboutSettings = async (req, res) => {
  try {
    let about = await prisma.aboutSetting.findFirst();
    
    // Jika data belum ada sama sekali, buatkan data default
    if (!about) {
      about = await prisma.aboutSetting.create({
        data: {
          title: "Mewujudkan Hunian Impian Anda Bersama",
          description: "Saeboemi Studio adalah mitra tepercaya Anda...",
          rating: "4.8",
          missions: JSON.stringify([
            "Memberikan layanan desain arsitektur dan interior yang inovatif...",
            "Menjalankan proses konstruksi dan renovasi dengan standar kualitas...",
            "Mengedepankan transparansi dalam setiap tahap pengerjaan..."
          ])
        }
      });
    }
    res.status(200).json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update data About
const updateAboutSettings = async (req, res) => {
  try {
    const { title, description, rating, missions } = req.body;
    
    let updateData = {
      title,
      description,
      rating,
      missions // String JSON dari frontend
    };

    // Cek upload file (menggunakan multer fields)
    if (req.files) {
      if (req.files['imageTop']) {
        updateData.imageTop = `/uploads/about/${req.files['imageTop'][0].filename}`;
      }
      if (req.files['imageBottom']) {
        updateData.imageBottom = `/uploads/about/${req.files['imageBottom'][0].filename}`;
      }
    }

    const updated = await prisma.aboutSetting.update({
      where: { id: 1 },
      data: updateData
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAboutSettings, updateAboutSettings };