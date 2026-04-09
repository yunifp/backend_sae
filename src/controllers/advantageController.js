const prisma = require('../config/db');

const getAdvantageSettings = async (req, res) => {
  try {
    let advantage = await prisma.advantageSetting.findFirst();
    
    if (!advantage) {
      advantage = await prisma.advantageSetting.create({
        data: {
          title: "Keunggulan Saeboemi",
          description: "Solusi bangun dan renovasi rumah dengan budget yang terkontrol, proses pengerjaan yang transparan, dan hasil akhir yang maksimal.",
          skills: JSON.stringify([
            { name: 'Arsitektur & Struktur', value: 90 },
            { name: 'Mekanikal & Elektrikal', value: 85 },
            { name: 'Desain & Interior', value: 98 },
          ]),
          totalClients: 50
        }
      });
    }
    res.status(200).json(advantage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAdvantageSettings = async (req, res) => {
  try {
    const { title, description, skills, totalClients } = req.body;
    
    let updateData = {
      title,
      description,
      totalClients: parseInt(totalClients),
      skills // JSON string dari frontend
    };

    if (req.file) {
      updateData.imageUrl = `/uploads/advantage/${req.file.filename}`;
    }

    const updated = await prisma.advantageSetting.update({
      where: { id: 1 },
      data: updateData
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAdvantageSettings, updateAdvantageSettings };