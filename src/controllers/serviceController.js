const prisma = require('../config/db');

const generateSlug = (name) => {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

const getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getServiceById = async (req, res) => {
  try {
    const service = await prisma.service.findUnique({ 
      where: { id: parseInt(req.params.id) } 
    });
    if (!service) return res.status(404).json({ message: 'Layanan tidak ditemukan' });
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getServiceBySlug = async (req, res) => {
  try {
    const service = await prisma.service.findUnique({ 
      where: { slug: req.params.slug } 
    });
    if (!service) return res.status(404).json({ message: 'Layanan tidak ditemukan' });
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createService = async (req, res) => {
  try {
    const { name, description, status, features } = req.body;
    
    let baseSlug = generateSlug(name);
    let slug = baseSlug;
    let counter = 1;
    
    while (await prisma.service.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const imageUrl = req.file ? `/uploads/services/${req.file.filename}` : null;

    const newService = await prisma.service.create({
      data: {
        name,
        slug,
        description,
        status: status || "Aktif",
        features: features || "[]",
        imageUrl
      }
    });
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, features } = req.body;
    
    const service = await prisma.service.findUnique({ where: { id: parseInt(id) } });
    if (!service) return res.status(404).json({ message: 'Layanan tidak ditemukan' });

    let updateData = {
      name,
      description,
      status,
      features
    };

    if (name && name !== service.name) {
      let baseSlug = generateSlug(name);
      let slug = baseSlug;
      let counter = 1;
      
      while (await prisma.service.findUnique({ where: { slug, NOT: { id: parseInt(id) } } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
      updateData.slug = slug;
    }

    if (req.file) {
      updateData.imageUrl = `/uploads/services/${req.file.filename}`;
    }

    const updatedService = await prisma.service.update({
      where: { id: parseInt(id) },
      data: updateData
    });
    res.status(200).json(updatedService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    await prisma.service.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Layanan dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllServices, getServiceById, getServiceBySlug, createService, updateService, deleteService };