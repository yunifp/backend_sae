const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const serviceRoutes = require('./routes/serviceRoute');
const postRoutes = require('./routes/postRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const faqRoutes = require('./routes/faqRoutes');
const heroRoutes = require('./routes/heroRoutes');
const advantageRoutes = require('./routes/advantageRoutes');
const serviceSettingRoutes = require('./routes/serviceSettingRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const contactSettingRoutes = require('./routes/contactSettingRoutes');
const teamRoutes = require('./routes/teamRoutes');
const userRoutes = require('./routes/userRoutes');
const { verifyToken, requireRole } = require('./middlewares/authMiddleware');

const app = express();
const PORT = process.env.PORT || 5001; 

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000','https://saeboemi.com'], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], 
  allowedHeaders: ['Content-Type', 'Authorization'], 
  credentials: true 
}));

app.use(express.json());
app.use('/uploads', express.static('public/uploads'));

app.get('/api/superadmin-only', verifyToken, requireRole(['SUPERADMIN']), (req, res) => {
  res.json({ message: 'Selamat datang Superadmin!' });
});

app.get('/api/dashboard', verifyToken, requireRole(['ADMIN', 'SUPERADMIN']), (req, res) => {
  res.json({ message: 'Ini data dashboard untuk admin dan superadmin.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes); 
app.use('/api/services', serviceRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/about-settings', aboutRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/hero-settings', heroRoutes);
app.use('/api/advantage-settings', advantageRoutes);
app.use('/api/service-settings', serviceSettingRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/contact-settings', contactSettingRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server berjalan di http://127.0.0.1:${PORT}`);
});