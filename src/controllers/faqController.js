const prisma = require('../config/db');

// Ambil semua FAQ
const getAllFaqs = async (req, res) => {
  try {
    const faqs = await prisma.faq.findMany({
      orderBy: { createdAt: 'asc' }
    });
    res.status(200).json(faqs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tambah FAQ Baru
const createFaq = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const newFaq = await prisma.faq.create({
      data: { question, answer }
    });
    res.status(201).json(newFaq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update FAQ
const updateFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer } = req.body;
    const updatedFaq = await prisma.faq.update({
      where: { id: parseInt(id) },
      data: { question, answer }
    });
    res.status(200).json(updatedFaq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Hapus FAQ
const deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.faq.delete({
      where: { id: parseInt(id) }
    });
    res.status(200).json({ message: "FAQ berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllFaqs, createFaq, updateFaq, deleteFaq };