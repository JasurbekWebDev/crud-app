const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/users');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server ishlayapti ✅' });
});

// Global error handler
app.use(errorHandler);

// MongoDB ulanish
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/crud_users';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB ulandi:', MONGO_URI);
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server http://localhost:${PORT} da ishlamoqda`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB ulanish xatosi:', err.message);
    process.exit(1);
  });
