const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const ExcelJS = require('exceljs');
const {
  User, AlumniRecord, Event, AlumniStory, AlumniStack,
  Notification, GalleryImage, HeritageEvent, Sponsor,
  Entrepreneur, Contact, Subscriber, AlumniProfile, CourseOffered
} = require('./models');
const { parseAlumniWorksheet, extractYear, normalizeCourse } = require('./excel-helpers');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

const JWT_SECRET = process.env.JWT_SECRET || 'gvp-alumni-portal-secret-key-2024';

// --- Auth Middleware ---
const requireAuth = async (req, res, next) => {
  try {
    const token = req.headers['x-auth-token'] || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
    if (!token) return res.status(401).json({ success: false, message: 'Authentication required' });
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

const requireAdmin = async (req, res, next) => {
  requireAuth(req, res, () => {
    const role = req.user?.role;
    if (['admin', 'super-admin', 'manager', 'editor'].includes(role)) {
      return next();
    }
    return res.status(403).json({ success: false, message: 'Admin access required' });
  });
};

const signToken = (user) => {
  return jwt.sign(
    { id: String(user._id || user.id), name: user.name, email: user.email, role: user.role || 'alumni' },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ==========================================
// 1. AUTHENTICATION ROUTES
// ==========================================
router.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: cleanEmail }).select('_id').lean();
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      role: 'alumni'
    });
    const token = signToken(user);
    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, profileCompleted: false }
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const cleanEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' });

    const token = signToken(user);
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileCompleted: user.profileCompleted
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

router.post('/auth/user/login', async (req, res) => {
  return router.handle({ ...req, url: '/auth/login' }, res);
});

router.get('/auth/me', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').lean();
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.email && user.email.endsWith('@gvp-alumni.local')) {
      user.email = '';
    }
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/auth/profile', requireAuth, async (req, res) => {
  try {
    const update = { ...req.body, profileCompleted: true };
    delete update.password;
    delete update.role;
    if (update.email && !update.email.endsWith('@gvp-alumni.local')) {
      const cleanEmail = String(update.email).trim().toLowerCase();
      const existing = await User.findOne({ email: cleanEmail, _id: { $ne: req.user.id } });
      if (existing) {
        return res.status(409).json({ success: false, message: 'This email is already registered to another account' });
      }
      update.email = cleanEmail;
    } else {
      delete update.email;
    }
    const user = await User.findByIdAndUpdate(req.user.id, update, { new: true }).select('-password').lean();
    if (user && user.email && user.email.endsWith('@gvp-alumni.local')) {
      user.email = '';
    }
    res.json({ success: true, user, message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Users List
router.get('/auth/users', requireAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 }).limit(100).lean();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================================
// 2. ALUMNI DIRECTORY & RECORDS (HIGH PERFORMANCE)
// ==========================================

// ==========================================
// 1b. ALUMNI DROPDOWN LOGIN (Cascading Dropdowns)
// ==========================================

// Get all distinct years from AlumniProfile
router.get('/alumni-login/years', async (req, res) => {
  try {
    let years = await AlumniProfile.distinct('year');
    if (!years || years.length === 0) {
      const courseYears = await CourseOffered.distinct('year');
      if (courseYears && courseYears.length > 0) {
        years = courseYears.map(String);
      }
    }
    years = years.filter((y) => /^\d{4}$/.test(String(y)));
    years.sort((a, b) => Number(a) - Number(b));
    res.json({ success: true, data: years });
  } catch (err) {
    console.error('[API /alumni-login/years] Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get courses available for a given year (from CourseOffered collection)
// Returns combined "Degree - Specialization" strings, plus any courses in AlumniProfile for that year
router.get('/alumni-login/courses', async (req, res) => {
  try {
    const { year } = req.query;
    if (!year) return res.status(400).json({ success: false, message: 'Year is required' });

    const numYear = Number(year);

    // Get courses from CourseOffered that existed by this year (year commenced <= selected year)
    const offeredCourses = await CourseOffered.find({ year: { $lte: numYear } }).lean();

    // Build a unique list of "Degree - Specialization"
    const courseSet = new Set();
    for (const c of offeredCourses) {
      const label = c.specialization ? `${c.degree} - ${c.specialization}` : c.degree;
      courseSet.add(label);
    }

    // Also get courses that alumni actually enrolled in for this year
    const profileCourses = await AlumniProfile.distinct('course', { year: String(year) });
    for (const pc of profileCourses) {
      courseSet.add(pc);
    }

    const courses = Array.from(courseSet).sort();
    res.json({ success: true, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get registration numbers for a given year + course
router.get('/alumni-login/regnos', async (req, res) => {
  try {
    const { year, course } = req.query;
    if (!year || !course) return res.status(400).json({ success: false, message: 'Year and course are required' });

    const regNos = await AlumniProfile.distinct('regNo', { year: String(year), course });
    regNos.sort();
    res.json({ success: true, data: regNos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get names for a given year + course + regNo
router.get('/alumni-login/names', async (req, res) => {
  try {
    const { year, course, regNo } = req.query;
    if (!year || !course || !regNo) return res.status(400).json({ success: false, message: 'Year, course, and regNo are required' });

    const names = await AlumniProfile.distinct('name', { year: String(year), course, regNo });
    names.sort();
    res.json({ success: true, data: names });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Alumni Login via dropdown selection (no password needed — verified by matching the imported record)
router.post('/auth/alumni-login', async (req, res) => {
  try {
    const { year, course, regNo, name } = req.body;
    if (!year || !course || !regNo || !name) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // Verify this combination exists in the imported profiles
    const profile = await AlumniProfile.findOne({
      year: String(year),
      course,
      regNo,
      name
    }).lean();

    if (!profile) {
      return res.status(401).json({ success: false, message: 'No matching alumni record found. Please check your details.' });
    }

    // Check if a User account already exists for this regNo
    let user = await User.findOne({ regdNo: regNo });

    if (!user) {
      // Auto-create a user account for this alumni
      const bcrypt = require('bcryptjs');
      const defaultPassword = await bcrypt.hash(regNo, 10); // default password = regNo
      user = await User.create({
        name: name.trim(),
        email: `${regNo.toLowerCase()}@gvp-alumni.local`, // placeholder email
        password: defaultPassword,
        role: 'alumni',
        passingYear: year,
        regdNo: regNo,
        course: course,
        profileCompleted: false
      });
    }

    const token = signToken(user);
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email && !user.email.endsWith('@gvp-alumni.local') ? user.email : '',
        role: user.role,
        profileCompleted: user.profileCompleted,
        passingYear: user.passingYear,
        regdNo: user.regdNo,
        course: user.course
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Login failed', error: err.message });
  }
});

router.get('/alumni-records/summary', async (req, res) => {
  try {
    const [totalAlumni, totalExcelPersons, totalEvents, verifiedGrads, distinctIndustries] = await Promise.all([
      AlumniRecord.estimatedDocumentCount(),
      AlumniProfile.countDocuments(),
      Event.countDocuments({ isActive: true }),
      User.countDocuments({ role: 'alumni' }),
      AlumniRecord.distinct('industry')
    ]);
    res.json({
      success: true,
      data: {
        totalAlumni: totalAlumni || 0,
        totalExcelPersons: totalExcelPersons || 0,
        totalEvents: totalEvents || 0,
        activeMembers: verifiedGrads || 0,
        industryCount: distinctIndustries.length || 0
      }
    });
  } catch (err) {
    res.json({ success: true, data: { totalAlumni: 0, totalExcelPersons: 0, totalEvents: 0, activeMembers: 0, industryCount: 0 } });
  }
});

// Fast paginated alumni directory search using lean() + projection
router.get(['/alumni-records', '/alumni-records/admin', '/alumni'], async (req, res) => {
  try {
    const { q, branch, year, status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (branch && branch !== 'all') query.branch = branch;
    if (year && year !== 'all') query.graduationYear = Number(year);
    if (status && status !== 'all') query.employmentStatus = status;

    if (q && String(q).trim()) {
      const regex = new RegExp(String(q).trim(), 'i');
      query.$or = [
        { fullName: regex },
        { companyName: regex },
        { jobTitle: regex },
        { workLocation: regex },
        { branch: regex }
      ];
    }

    const skip = (Math.max(1, Number(page)) - 1) * Number(limit);
    const [records, total] = await Promise.all([
      AlumniRecord.find(query)
        .select('fullName graduationYear degree branch employmentStatus companyName jobTitle workLocation profilePhoto linkedinUrl')
        .sort({ graduationYear: -1, fullName: 1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      AlumniRecord.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: records,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)) || 1
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/alumni-records/me', requireAuth, async (req, res) => {
  try {
    const record = await AlumniRecord.findOne({ userId: req.user.id }).lean();
    res.json({ success: true, data: record || null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/alumni-records/me', requireAuth, async (req, res) => {
  try {
    const data = { ...req.body, userId: req.user.id };
    const cleanEmail = (req.body.email || req.user.email || '').toLowerCase().trim();
    if (cleanEmail) {
      data.email = cleanEmail;
      if (!cleanEmail.endsWith('@gvp-alumni.local')) {
        await User.findByIdAndUpdate(req.user.id, { email: cleanEmail, profileCompleted: true });
      }
    }

    const record = await AlumniRecord.findOneAndUpdate(
      { userId: req.user.id },
      { $set: data },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    // Mark user profile as completed
    await User.findByIdAndUpdate(req.user.id, { profileCompleted: true });

    res.json({ success: true, data: record, message: 'Alumni record updated successfully' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ==========================================
// 3. EVENTS & REUNIONS
// ==========================================
router.get('/events', async (req, res) => {
  try {
    const events = await Event.find({ isActive: true })
      .select('title description date location type images banner organizer maxParticipants registrations.length')
      .sort({ date: 1 })
      .lean();
    res.json({ success: true, data: events });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.get('/events/admin/all', requireAdmin, async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 }).lean();
    res.json({ success: true, data: events });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/events/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).lean();
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, data: event });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/events/:id/register', async (req, res) => {
  try {
    const { name, email, phone, organization, message } = req.body;
    if (!name || !email) return res.status(400).json({ success: false, message: 'Name and email are required' });

    const cleanEmail = String(email).trim().toLowerCase();
    const event = await Event.findById(req.params.id);
    if (!event || !event.isActive) {
      return res.status(404).json({ success: false, message: 'Event not open for registration' });
    }

    const alreadyRegistered = event.registrations.some(r => r.email.toLowerCase() === cleanEmail);
    if (alreadyRegistered) {
      return res.status(400).json({ success: false, message: 'You have already registered for this event' });
    }

    event.registrations.push({ name, email: cleanEmail, phone, organization, message });
    await event.save();

    res.status(201).json({ success: true, message: 'RSVP confirmed! See you at the event.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/events', requireAdmin, async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json({ success: true, data: event });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/events/:id', requireAdmin, async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
    res.json({ success: true, data: event });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/events/:id', requireAdmin, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 4. STORIES & SPOTLIGHTS
// ==========================================
router.get('/stories', async (req, res) => {
  try {
    const stories = await AlumniStory.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: stories });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.post('/stories', requireAdmin, async (req, res) => {
  try {
    const story = await AlumniStory.create(req.body);
    res.status(201).json({ success: true, data: story });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/stories/:id', requireAdmin, async (req, res) => {
  try {
    await AlumniStory.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Story deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 5. NOTIFICATIONS / TICKER
// ==========================================
router.get('/notifications', async (req, res) => {
  try {
    const notices = await Notification.find({ visible: true }).sort({ createdAt: -1 }).limit(10).lean();
    res.json({ success: true, data: notices });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.post('/notifications', requireAdmin, async (req, res) => {
  try {
    const notice = await Notification.create(req.body);
    res.status(201).json({ success: true, data: notice });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/notifications/:id', requireAdmin, async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 6. GALLERY, HERITAGE, SPONSORS, ENTREPRENEURS
// ==========================================
router.get('/gallery', async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json({ success: true, data: images });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.get('/heritage', async (req, res) => {
  try {
    const events = await HeritageEvent.find({ isActive: true }).lean();
    res.json({ success: true, data: events });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.get('/sponsors', async (req, res) => {
  try {
    const sponsors = await Sponsor.find().sort({ order: 1 }).lean();
    res.json({ success: true, data: sponsors });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

router.get('/entrepreneurs', async (req, res) => {
  try {
    const list = await Entrepreneur.find().sort({ order: 1 }).lean();
    res.json({ success: true, data: list });
  } catch (err) {
    res.json({ success: true, data: [] });
  }
});

// ==========================================
// 7. CONTACT & NEWSLETTER SUBSCRIBERS
// ==========================================
router.post('/contacts', async (req, res) => {
  try {
    const { name, email, phone, subject, message, type } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone || '',
      subject: subject.trim(),
      message: message.trim(),
      type: type || 'general'
    });
    res.status(201).json({ success: true, message: 'Your message has been sent to the Alumni Committee.', data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/contacts/admin/all', requireAdmin, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/subscribers', async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Valid email is required' });
    }
    const cleanEmail = email.trim().toLowerCase();
    await Subscriber.findOneAndUpdate(
      { email: cleanEmail },
      { $set: { email: cleanEmail, name: (name || '').trim(), subscribedAt: new Date() } },
      { upsert: true, new: true }
    );
    res.status(201).json({ success: true, message: 'Thank you for subscribing to GVP Alumni updates!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/subscribers/admin/all', requireAdmin, async (req, res) => {
  try {
    const list = await Subscriber.find().sort({ subscribedAt: -1 }).lean();
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ==========================================
// 8. ADMIN EXCEL PERSONS & EXCEL IMPORT/EXPORT
// ==========================================
router.get('/admin/excel-persons', requireAdmin, async (req, res) => {
  try {
    const { q, year, course, page = 1, limit = 1000 } = req.query;
    const query = {};

    if (year && year !== 'all') query.year = String(year);
    if (course && course !== 'all') query.course = String(course);

    if (q && String(q).trim()) {
      const escaped = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      query.$or = [
        { name: regex },
        { regNo: regex },
        { course: regex },
        { batch: regex },
        { year: regex },
        { email: regex },
        { whatsapp: regex },
        { college: regex },
        { journey: regex },
        { fatherName: regex }
      ];
    }

    const safeLimit = Math.min(2000, Math.max(1, Number(limit) || 1000));
    const skip = (Math.max(1, Number(page)) - 1) * safeLimit;

    const [persons, total, totalAll, years, courses] = await Promise.all([
      AlumniProfile.find(query)
        .sort({ createdAt: -1, year: -1, name: 1 })
        .skip(skip)
        .limit(safeLimit)
        .lean(),
      AlumniProfile.countDocuments(query),
      AlumniProfile.countDocuments(),
      AlumniProfile.distinct('year'),
      AlumniProfile.distinct('course')
    ]);

    years.sort((a, b) => String(a).localeCompare(String(b)));
    courses.sort((a, b) => String(a).localeCompare(String(b)));

    res.json({
      success: true,
      data: persons,
      total,
      totalAll,
      years,
      courses,
      pagination: {
        total,
        page: Number(page) || 1,
        pages: Math.ceil(total / safeLimit) || 1
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/admin/excel-persons', requireAdmin, async (req, res) => {
  try {
    const {
      name, batch, year, course, regNo, college,
      parentName, fatherName, birthday, interests,
      journey, support, whatsapp, email, photoUrl
    } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Full Name is required' });
    }

    const cleanBatch = String(batch || year || '').trim();
    const resolvedYear = year && String(year).trim()
      ? String(year).trim()
      : extractYear(cleanBatch);
    const resolvedCourse = normalizeCourse(course);

    let resolvedRegNo = regNo ? String(regNo).trim() : '';
    if (!resolvedRegNo) {
      const count = await AlumniProfile.countDocuments();
      const prefix = /^\d{4}$/.test(resolvedYear) ? resolvedYear : 'MISC';
      resolvedRegNo = `GVP${prefix}${String(count + 1).padStart(4, '0')}`;
    }

    const created = await AlumniProfile.create({
      name: String(name).trim(),
      batch: cleanBatch,
      year: resolvedYear,
      course: resolvedCourse,
      regNo: resolvedRegNo,
      college: String(college || '').trim(),
      parentName: String(parentName || '').trim(),
      fatherName: String(fatherName || '').trim(),
      birthday: String(birthday || '').trim(),
      interests: String(interests || '').trim(),
      journey: String(journey || '').trim(),
      support: String(support || '').trim(),
      whatsapp: String(whatsapp || '').trim(),
      email: String(email || '').trim().toLowerCase(),
      photoUrl: String(photoUrl || '').trim(),
      source: 'manual'
    });

    res.status(201).json({
      success: true,
      message: `${created.name} added to Excel alumni records`,
      data: created
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A person with the same year, course, registration number, and name already exists.'
      });
    }
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/admin/excel-persons/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await AlumniProfile.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Person record not found' });
    }
    res.json({ success: true, message: 'Person removed from Excel records' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/admin/excel-upload', requireAdmin, upload.single('file'), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ success: false, message: 'Please upload an Excel (.xlsx) file' });
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(req.file.buffer);

    const ws = workbook.getWorksheet('Form Responses 1') || workbook.worksheets.find((sheet) => sheet.rowCount > 1);
    if (!ws) {
      return res.status(400).json({ success: false, message: 'No worksheet with data rows found in the uploaded file' });
    }

    const existingCount = await AlumniProfile.countDocuments();
    const parsed = parseAlumniWorksheet(ws, {
      source: 'upload',
      startSequence: existingCount + 1
    });

    if (parsed.length === 0) {
      return res.status(400).json({ success: false, message: 'No valid person rows found in the Excel sheet' });
    }

    let added = 0;
    let skipped = 0;

    try {
      const inserted = await AlumniProfile.insertMany(parsed, { ordered: false });
      added = inserted.length;
      skipped = parsed.length - added;
    } catch (bulkErr) {
      if (bulkErr.insertedDocs) {
        added = bulkErr.insertedDocs.length;
        skipped = parsed.length - added;
      } else if (bulkErr.code === 11000) {
        skipped = parsed.length;
      } else {
        throw bulkErr;
      }
    }

    res.status(201).json({
      success: true,
      message: `Excel processed: ${added} added, ${skipped} duplicates skipped.`,
      data: { added, skipped, totalInFile: parsed.length }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: `Excel upload failed: ${err.message}` });
  }
});

router.get('/admin/excel-export', requireAdmin, async (req, res) => {
  try {
    const persons = await AlumniProfile.find().sort({ year: 1, name: 1 }).lean();

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Alumni Excel Data');
    sheet.columns = [
      { header: 'Reg No', key: 'regNo', width: 16 },
      { header: 'Full Name', key: 'name', width: 28 },
      { header: 'Year', key: 'year', width: 10 },
      { header: 'Batch', key: 'batch', width: 16 },
      { header: 'Course / Stream', key: 'course', width: 28 },
      { header: 'College / Campus', key: 'college', width: 38 },
      { header: 'Email Id', key: 'email', width: 28 },
      { header: 'Whatsapp Number', key: 'whatsapp', width: 18 },
      { header: "Father's Name", key: 'fatherName', width: 24 },
      { header: 'Parent / Spouse', key: 'parentName', width: 24 },
      { header: 'Birthday', key: 'birthday', width: 14 },
      { header: 'Interests & Accomplishments', key: 'interests', width: 32 },
      { header: 'Career Journey', key: 'journey', width: 36 },
      { header: 'Support', key: 'support', width: 22 },
      { header: 'Photo URL', key: 'photoUrl', width: 36 },
      { header: 'Source', key: 'source', width: 10 }
    ];

    sheet.getRow(1).font = { bold: true };
    persons.forEach((p) => sheet.addRow(p));

    const buffer = await workbook.xlsx.writeBuffer();
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="gvp-alumni-excel-data.xlsx"');
    res.send(Buffer.from(buffer));
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
