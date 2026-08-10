import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { testConnection, getDbStatus } from './config/db.js';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import destinationRoutes from './routes/destinationRoutes.js';
import provinceRoutes from './routes/provinceRoutes.js';
import cultureRoutes from './routes/cultureRoutes.js';
import biodiversityRoutes from './routes/biodiversityRoutes.js';
import culinaryRoutes from './routes/culinaryRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import festivalRoutes from './routes/festivalRoutes.js';
import timelineRoutes from './routes/timelineRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:4173',
  'http://localhost:5000',
  'http://127.0.0.1:5173'
];
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS policy blocked origin: ${origin}`));
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Serve Uploaded Media Files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve Client Assets (images, etc.)
app.use('/assets', express.static(path.join(__dirname, '../client/src/assets')));

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/destinations', destinationRoutes);
app.use('/api/v1/provinces', provinceRoutes);
app.use('/api/v1/cultures', cultureRoutes);
app.use('/api/v1/biodiversity', biodiversityRoutes);
app.use('/api/v1/culinary', culinaryRoutes);
app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/v1/festivals', festivalRoutes);
app.use('/api/v1/timeline', timelineRoutes);

// Base / Health Check Route
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    app: 'Indonesia Explorer API',
    version: '1.0.0',
    databaseConnected: getDbStatus(),
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, async () => {
    console.log(`==================================================`);
    console.log(`🚀 Indonesia Explorer Server running on port ${PORT}`);
    console.log(`🌐 Base URL: http://localhost:${PORT}/api/v1`);
    console.log(`==================================================`);
    await testConnection();
  });
}

export default app;
