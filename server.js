const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const connectDB = require('./server/db');
const apiRoutes = require('./server/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Fast Middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static images directly from public directory with HTTP caching
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir, { maxAge: '1d' }));
app.use('/images', express.static(path.join(publicDir, 'images'), { maxAge: '7d' }));
app.use('/home-gallery', express.static(path.join(publicDir, 'home-gallery'), { maxAge: '7d' }));

// Ensure MongoDB connection before handling requests (crucial for serverless cold-starts)
app.use(async (req, res, next) => {
  try {
    await connectDB();
  } catch (err) {
    console.error('[DB Middleware] Error connecting to MongoDB:', err.message);
  }
  next();
});

// Mount API routes (support both /api/* and /* in case rewrite strips prefix)
app.use('/api', apiRoutes);
app.use(apiRoutes);

// Health check routes
app.get(['/api/health', '/health'], (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString(), service: 'alumni-site-unified' });
});

// Serve frontend in production (dist directory)
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(distDir, 'index.html'));
    }
  });
}

if (require.main === module) {
  connectDB();
  app.listen(PORT, () => {
    console.log(`\n🚀 GVP Alumni Site Unified Server running on port ${PORT}`);
    console.log(`📡 API Endpoints live at http://localhost:${PORT}/api`);
    console.log(`🖼️ Static Assets served from ${publicDir}\n`);
  });
}

module.exports = app;
