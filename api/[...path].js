const mongoose = require('mongoose');
const app = require('../server');
const connectDB = require('../server/db');

module.exports = async (req, res) => {
  const connection = await connectDB();
  if (!connection || mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database connection is unavailable'
    });
  }

  return app(req, res);
};
