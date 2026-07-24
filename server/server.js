const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    process.env.CLIENT_URL,
  ].filter(Boolean),
  methods: ['GET', 'POST'],
  credentials: true,
}));

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────
app.use('/api/contact', require('./routes/contact'));

app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', message: 'Ajith Portfolio API is running 🚀', timestamp: new Date().toISOString() })
);

// 404 fallback
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// ── DB + Server start ─────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ajith_portfolio';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connected');
    app.listen(PORT, () => console.log(`🚀  Server running → http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌  MongoDB connection failed:', err.message);
    console.log('⚠️   Starting server without DB (contact form will not persist messages)');
    app.listen(PORT, () => console.log(`🚀  Server running → http://localhost:${PORT}`));
  });
