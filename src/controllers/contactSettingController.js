const prisma = require('../config/db');

const getContactSettings = async (req, res) => {
  try {
    let setting = await prisma.contactSetting.findFirst();
    if (!setting) {
      setting = await prisma.contactSetting.create({
        data: {
          title: "Mari Wujudkan \n Hunian Impian \n Anda Bersama",
          description: "Punya rencana untuk membangun dari nol atau merenovasi rumah? Jangan ragu untuk mendiskusikannya dengan tim ahli kami di Saeboemi Studio.",
          buttonText: "Konsultasi Sekarang",
          buttonLink: "/contact"
        }
      });
    }
    res.status(200).json(setting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateContactSettings = async (req, res) => {
  try {
    const { title, description, buttonText, buttonLink } = req.body;
    let updateData = { title, description, buttonText, buttonLink };

    if (req.file) {
      updateData.imageUrl = `/uploads/contact/${req.file.filename}`;
    }

    const updated = await prisma.contactSetting.update({
      where: { id: 1 },
      data: updateData
    });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getContactSettings, updateContactSettings };