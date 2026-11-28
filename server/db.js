const mongoose = require('mongoose');
const dns = require('dns');

// Google Public DNS for reliable SRV lookups on Windows local environment
if (process.platform === 'win32') {
  try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
  } catch (e) {}
}

let cachedConnection = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.warn('[DB] MONGO_URI is not set. Working in offline mock mode.');
    return null;
  }

  if (!cachedConnection) {
    cachedConnection = mongoose.connect(mongoUri, {
      maxPoolSize: 20,
      minPoolSize: 5,
      serverSelectionTimeoutMS: 6000,
      socketTimeoutMS: 25000,
      retryWrites: true,
    }).then((conn) => {
      console.log('⚡ Connected to MongoDB (High Performance Pool)');
      return conn;
    }).catch((err) => {
      cachedConnection = null;
      console.error('[DB] Connection error:', err.message);
      return null;
    });
  }

  return cachedConnection;
};

module.exports = connectDB;
