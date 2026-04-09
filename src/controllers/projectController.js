const prisma = require('../config/db');

const getAllProjects = async (req, res) => {
  try {
    const { search, status } = req.query;
    let filterCondition = {};
    if (search) {
      filterCondition.OR = [
        { title: { contains: search } },
        { client: { contains: search } }
      ];
    }
    if (status && status !== 'all') filterCondition.status = status;

    const projects = await prisma.project.findMany({
      where: filterCondition,
      include: { images: true },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await prisma.project.findUnique({ 
      where: { id: parseInt(req.params.id) },
      include: { images: true }
    });
    if (!project) return res.status(404).json({ message: 'Proyek tidak ditemukan' });
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, client, location, year, status, category, description } = req.body;
    
    const projectImages = [];

    if (req.files && req.files['thumbnail']) {
      projectImages.push({
        url: `/uploads/projects/${req.files['thumbnail'][0].filename}`,
        type: 'thumbnail'
      });
    }

    if (req.files && req.files['gallery']) {
      req.files['gallery'].forEach(file => {
        projectImages.push({
          url: `/uploads/projects/${file.filename}`,
          type: 'detail'
        });
      });
    }

    const newProject = await prisma.project.create({
      data: {
        title, client, location,
        year: parseInt(year),
        status, category, description,
        images: {
          create: projectImages
        }
      },
      include: { images: true }
    });
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, client, location, year, status, category, description } = req.body;
    
    let updateData = {
      title, client, location,
      year: parseInt(year),
      status, category, description
    };

    const updatedProject = await prisma.project.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    if (req.files && req.files['thumbnail']) {
      await prisma.projectImage.deleteMany({
        where: { projectId: parseInt(id), type: 'thumbnail' }
      });
      await prisma.projectImage.create({
        data: {
          url: `/uploads/projects/${req.files['thumbnail'][0].filename}`,
          type: 'thumbnail',
          projectId: parseInt(id)
        }
      });
    }

    if (req.files && req.files['gallery']) {
      await prisma.projectImage.deleteMany({
        where: { projectId: parseInt(id), type: 'detail' }
      });

      const newGalleryImages = req.files['gallery'].map(file => ({
        url: `/uploads/projects/${file.filename}`,
        type: 'detail',
        projectId: parseInt(id)
      }));

      await prisma.projectImage.createMany({
        data: newGalleryImages
      });
    }

    const finalProject = await prisma.project.findUnique({
      where: { id: parseInt(id) },
      include: { images: true }
    });

    res.status(200).json(finalProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    await prisma.project.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Proyek dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllProjects, getProjectById, createProject, updateProject, deleteProject };