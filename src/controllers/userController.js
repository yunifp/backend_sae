const prisma = require('../config/db');
const bcrypt = require('bcryptjs');

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create User
const createUser = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await prisma.user.create({
      data: { email, name, role, password: hashedPassword }
    });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Email sudah digunakan atau data tidak valid." });
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name, role, password } = req.body;
    
    let data = { email, name, role };
    if (password) {
      const salt = await bcrypt.genSalt(10);
      data.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Cari data user yang akan dihapus
    const userTarget = await prisma.user.findUnique({
      where: { id: parseInt(id) }
    });

    if (!userTarget) {
      return res.status(404).json({ message: "User tidak ditemukan." });
    }

    // 2. CEK: Jika user adalah SUPERADMIN, larang penghapusan
    if (userTarget.role === 'SUPERADMIN') {
      return res.status(403).json({ 
        message: "Akses Ditolak: Akun SUPERADMIN tidak dapat dihapus untuk alasan keamanan." 
      });
    }

    // 3. Tambahan: Mencegah menghapus diri sendiri
    if (req.user.id === parseInt(id)) {
      return res.status(400).json({ message: "Tidak bisa menghapus akun sendiri." });
    }

    await prisma.user.delete({ where: { id: parseInt(id) } });
    res.json({ message: "User berhasil dihapus." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };