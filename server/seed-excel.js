/**
 * Seed script: imports data from both Excel files into MongoDB.
 *
 * 1. "Profile for Souvenir.xlsx" → AlumniProfile collection
 *    Extracts: year (from Batch column), course (Stream), regNo (auto-generated), name (Full Name)
 *
 * 2. "Year wise Programs & courses offered in GVP institutions.xlsx" → CourseOffered collection
 *    Uses "Courses offered YOCwise" sheet: year, degree, specialization, institution, remarks
 *
 * Usage: node server/seed-excel.js
 */

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const ExcelJS = require('exceljs');
const connectDB = require('./db');
const { AlumniProfile, CourseOffered } = require('./models');

// Extract the starting year from various batch formats like "1989-1992", "2011 2015", "2022", etc.
function extractYear(batchStr) {
  if (!batchStr) return null;
  const s = String(batchStr).trim();
  // Match the first 4-digit year
  const match = s.match(/(\d{4})/);
  return match ? match[1] : null;
}

// Extract text from a cell value (handles plain strings, rich text, and hyperlink objects)
function cellText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  // ExcelJS hyperlink object: { text: "...", hyperlink: "..." }
  if (value.text) return String(value.text).trim();
  // ExcelJS rich text: { richText: [{ text: "..." }, ...] }
  if (value.richText) return value.richText.map(r => r.text || '').join('').trim();
  return String(value).trim();
}

// Normalize course/stream names for consistent storage
function normalizeCourse(stream) {
  if (!stream) return '';
  return cellText(stream).replace(/\s+/g, ' ');
}

async function seedProfiles() {
  const filePath = path.resolve(__dirname, '..', 'Profile for Souvenir  .xlsx');
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);

  const ws = workbook.getWorksheet('Form Responses 1');
  if (!ws) {
    console.error('Sheet "Form Responses 1" not found in Profile for Souvenir.xlsx');
    return 0;
  }

  const profiles = [];
  let rowIndex = 0;

  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip header

    const name = row.getCell(2).value; // Full Name
    const batch = row.getCell(5).value; // Batch
    const stream = row.getCell(6).value; // Stream

    if (!name || !batch) return;

    const year = extractYear(cellText(batch));
    if (!year) return;

    const course = normalizeCourse(stream);
    if (!course) return;

    rowIndex++;
    // Generate a registration number based on year + index (since the Excel doesn't have regNo)
    const regNo = `GVP${year}${String(rowIndex).padStart(4, '0')}`;

    profiles.push({
      year,
      course,
      regNo,
      name: cellText(name)
    });
  });

  if (profiles.length === 0) {
    console.log('No profiles found to seed.');
    return 0;
  }

  // Clear existing and bulk insert
  await AlumniProfile.deleteMany({});
  const result = await AlumniProfile.insertMany(profiles, { ordered: false }).catch(err => {
    // Handle duplicate key errors gracefully
    if (err.insertedDocs) return err.insertedDocs;
    throw err;
  });

  const count = Array.isArray(result) ? result.length : profiles.length;
  console.log(`✅ Seeded ${count} alumni profiles`);
  return count;
}

async function seedCourses() {
  const filePath = path.resolve(__dirname, '..', 'Year wise Programs & courses offered in GVP institutions.xlsx');
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);

  const ws = workbook.getWorksheet('Courses offered YOCwise');
  if (!ws) {
    console.error('Sheet "Courses offered YOCwise" not found');
    return 0;
  }

  const courses = [];

  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip header

    const degree = row.getCell(1).value;
    const specialization = row.getCell(2).value;
    const year = row.getCell(3).value;
    const institution = row.getCell(4).value;
    const remarks = row.getCell(5).value;

    if (!year || !degree) return;

    courses.push({
      year: Number(year),
      degree: String(degree).trim(),
      specialization: specialization ? String(specialization).trim() : '',
      institution: institution ? String(institution).trim() : '',
      remarks: remarks ? String(remarks).trim() : ''
    });
  });

  if (courses.length === 0) {
    console.log('No courses found to seed.');
    return 0;
  }

  // Clear existing and bulk insert
  await CourseOffered.deleteMany({});
  await CourseOffered.insertMany(courses);
  console.log(`✅ Seeded ${courses.length} courses`);
  return courses.length;
}

async function main() {
  console.log('\n🌱 Starting Excel → MongoDB seed...\n');

  await connectDB();

  const [profileCount, courseCount] = await Promise.all([
    seedProfiles(),
    seedCourses()
  ]);

  console.log(`\n📊 Summary:`);
  console.log(`   Alumni Profiles: ${profileCount}`);
  console.log(`   Courses Offered: ${courseCount}`);
  console.log('\n✅ Seeding complete!\n');

  await mongoose.disconnect();
  process.exit(0);
}

main().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
