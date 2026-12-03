/**
 * Seed / update the administrator account in MongoDB.
 *
 * Reads ADMIN_EMAIL, ADMIN_PASSWORD, and optional ADMIN_NAME from .env
 * (or accepts [email] [password] [name] as CLI arguments).
 *
 * Usage: node server/seed-admin.js
 */

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./db');
const { User } = require('./models');

async function seedAdmin() {
  const rawEmail = process.argv[2] || process.env.ADMIN_EMAIL || process.env.EMAIL_ADMIN;
  const rawPassword = process.argv[3] || process.env.ADMIN_PASSWORD;
  const adminName = (process.argv[4] || process.env.ADMIN_NAME || 'GVP Administrator').trim();

  if (!rawEmail || !rawPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be provided via .env or CLI arguments.');
  }

  const email = String(rawEmail).trim().toLowerCase();
  const conn = await connectDB();
  if (!conn) {
    throw new Error('Could not connect to MongoDB. Check MONGO_URI in .env.');
  }

  const hashedPassword = await bcrypt.hash(String(rawPassword), 10);

  const admin = await User.findOneAndUpdate(
    { email },
    {
      $set: {
        name: adminName,
        email,
        password: hashedPassword,
        role: 'admin',
        profileCompleted: true
      }
    },
    { upsert: true, returnDocument: 'after', runValidators: true }
  ).select('_id name email role profileCompleted');

  console.log(`Admin account ready: ${admin.email} (role: ${admin.role}, id: ${admin._id})`);
}

seedAdmin()
  .then(async () => {
    await mongoose.disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('Failed to seed admin account:', err.message);
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    process.exit(1);
  });
