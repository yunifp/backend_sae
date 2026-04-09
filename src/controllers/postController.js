const prisma = require('../config/db');

const generateSlug = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ 
      where: { id: parseInt(req.params.id) } 
    });
    if (!post) return res.status(404).json({ message: 'Artikel tidak ditemukan' });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPostBySlug = async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ 
      where: { slug: req.params.slug } 
    });
    if (!post) return res.status(404).json({ message: 'Artikel tidak ditemukan' });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, slug, excerpt, content, category, status } = req.body;
    
    let finalSlug = slug ? generateSlug(slug) : generateSlug(title);
    let counter = 1;
    let originalSlug = finalSlug;
    
    while (await prisma.post.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${originalSlug}-${counter}`;
      counter++;
    }

    const imageUrl = req.file ? `/uploads/posts/${req.file.filename}` : null;

    const newPost = await prisma.post.create({
      data: {
        title,
        slug: finalSlug,
        excerpt,
        content,
        category,
        status: status || "Draft",
        imageUrl
      }
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, excerpt, content, category, status } = req.body;
    
    const post = await prisma.post.findUnique({ where: { id: parseInt(id) } });
    if (!post) return res.status(404).json({ message: 'Artikel tidak ditemukan' });

    let updateData = {
      title,
      excerpt,
      content,
      category,
      status
    };

    if (slug) {
      let finalSlug = generateSlug(slug);
      let counter = 1;
      let originalSlug = finalSlug;
      
      while (await prisma.post.findUnique({ where: { slug: finalSlug, NOT: { id: parseInt(id) } } })) {
        finalSlug = `${originalSlug}-${counter}`;
        counter++;
      }
      updateData.slug = finalSlug;
    }

    if (req.file) {
      updateData.imageUrl = `/uploads/posts/${req.file.filename}`;
    }

    const updatedPost = await prisma.post.update({
      where: { id: parseInt(id) },
      data: updateData
    });
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    await prisma.post.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Artikel dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllPosts, getPostById, getPostBySlug, createPost, updatePost, deletePost };