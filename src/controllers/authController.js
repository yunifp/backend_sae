const prisma = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Konfigurasi Transporter SMTP Saeboemi
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: true, // true untuk port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  // Tambahkan baris ini untuk memaksa autentikasi yang benar
  authMethod: 'PLAIN', 
  tls: {
    rejectUnauthorized: false
  },
  debug: true, // Nyalakan untuk melihat log detail di terminal
  logger: true  // Nyalakan untuk melihat log detail di terminal
});

// 1. Fungsi Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'Email tidak ditemukan' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Password salah' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

// 2. Fungsi Kirim OTP via SMTP
const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: "Email tidak terdaftar dalam sistem." });
    }

    // Generate 6 Digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 15 * 60 * 1000); // Expired dalam 15 menit

    // Simpan OTP ke database
    await prisma.user.update({
      where: { email },
      data: { resetOtp: otp, resetOtpExpires: expires }
    });

    // Kirim Email via SMTP Saeboemi
    const mailOptions = {
      from: `"Saeboemi Studio Admin" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Kode Reset Password - Saeboemi Admin",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee;">
          <h2 style="color: #181A1F;">Halo, ${user.name}</h2>
          <p>Kami menerima permintaan untuk mengatur ulang password akun Saeboemi Anda.</p>
          <div style="background: #181A1F; padding: 15px; text-align: center; margin: 20px 0;">
            <span style="color: #DDF247; font-size: 32px; font-weight: bold; letter-spacing: 5px;">${otp}</span>
          </div>
          <p style="color: #666; font-size: 12px;">Kode ini berlaku selama 15 menit. Jika Anda tidak merasa melakukan permintaan ini, silakan abaikan email ini.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Kode OTP telah dikirim ke email Anda." });
  } catch (error) {
    console.error("SMTP ERROR:", error);
    res.status(500).json({ message: "Gagal mengirim email. Periksa konfigurasi SMTP server." });
  }
};

// 3. Fungsi Verifikasi OTP & Reset Password
const resetPasswordWithOtp = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || user.resetOtp !== otp) {
      return res.status(400).json({ message: "Kode OTP salah." });
    }

    // Cek kadaluwarsa
    if (new Date() > user.resetOtpExpires) {
      return res.status(400).json({ message: "Kode OTP telah kadaluwarsa." });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password dan bersihkan field OTP
    await prisma.user.update({
      where: { email },
      data: { 
        password: hashedPassword, 
        resetOtp: null, 
        resetOtpExpires: null 
      }
    });

    res.status(200).json({ message: "Password berhasil diperbarui. Silakan login kembali." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan saat memproses password baru." });
  }
};

// 4. Fungsi Register
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email sudah terdaftar' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: role || 'ADMIN' }
    });

    res.status(201).json({ message: 'User berhasil dibuat', user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

module.exports = { login, register, sendResetOtp, resetPasswordWithOtp };