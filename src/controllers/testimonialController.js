const prisma = require('../config/db');

// Get all testimonials
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create testimonial
const createTestimonial = async (req, res) => {
  try {
    const { name, title, review, rating } = req.body;
    const newTestimonial = await prisma.testimonial.create({
      data: { name, title, review, rating: parseInt(rating) }
    });
    res.status(201).json(newTestimonial);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update testimonial
const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, title, review, rating } = req.body;
    const updated = await prisma.testimonial.update({
      where: { id: parseInt(id) },
      data: { name, title, review, rating: parseInt(rating) }
    });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete testimonial
const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.testimonial.delete({ where: { id: parseInt(id) } });
    res.status(200).json({ message: "Testimonial deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial };