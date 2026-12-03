const mongoose = require('mongoose');

// --- 1. User Model ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['alumni', 'editor', 'manager', 'super-admin', 'admin'], default: 'alumni', index: true },
  profileCompleted: { type: Boolean, default: false },
  tokenVersion: { type: Number, default: 0 },
  passingYear: { type: String, default: '' },
  regdNo: { type: String, default: '' },
  course: { type: String, default: '' },
  mobileNo: { type: String, default: '' },
  experienceYears: { type: String, default: '' },
  employmentStatus: { type: String, default: '' },
  companyName: { type: String, default: '' },
  designation: { type: String, default: '' },
  roleAndResponsibility: { type: String, default: '' },
  address: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  country: { type: String, default: '' },
  photoUrl: { type: String, default: '' },
  contributions: { type: [String], default: [] },
  otherContribution: { type: String, default: '' },
  interests: { type: [String], default: [] }
}, { timestamps: true });

// --- 2. Alumni Record Model (Detailed Directory) ---
const alumniRecordSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true, index: true },
  fullName: { type: String, required: true, trim: true, index: true },
  profilePhoto: { type: String, default: '' },
  graduationName: { type: String, default: '' },
  degree: { type: String, required: true, trim: true, index: true },
  branch: { type: String, required: true, trim: true, index: true },
  graduationYear: { type: Number, required: true, index: true },
  mobile: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  linkedinUrl: { type: String, default: '' },
  employmentStatus: { type: String, required: true, index: true },
  companyName: { type: String, default: '', index: true },
  jobTitle: { type: String, default: '' },
  industry: { type: String, default: '', index: true },
  workLocation: { type: String, default: '', index: true },
  country: { type: String, default: 'India' },
  contributions: { type: [String], default: [] },
  otherContribution: { type: String, default: '' },
  professionalAreas: { type: [String], default: [] },
  professionalOther: { type: String, default: '' }
}, { timestamps: true });

// Compound indexes for lightning searches
alumniRecordSchema.index({ graduationYear: 1, branch: 1 });
alumniRecordSchema.index({ employmentStatus: 1, industry: 1 });
alumniRecordSchema.index({ fullName: 'text', companyName: 'text', jobTitle: 'text' });

// --- 3. Event Model ---
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  date: { type: Date, required: true, index: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['conference', 'workshop', 'seminar', 'cultural', 'sports', 'reunion', 'other'], default: 'reunion' },
  images: [{ type: String }],
  banner: { type: String, default: '' },
  organizer: { type: String, default: 'GVP Alumni Association' },
  registrationLink: { type: String, default: '' },
  maxParticipants: { type: Number, default: 0 },
  registrations: [{
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, default: '' },
    organization: { type: String, default: '' },
    message: { type: String, default: '' },
    registeredAt: { type: Date, default: Date.now }
  }],
  isActive: { type: Boolean, default: true, index: true }
}, { timestamps: true });

eventSchema.index({ isActive: 1, date: 1 });

// --- 4. Alumni Story Model ---
const alumniStorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  batch: { type: String, default: '' },
  branch: { type: String, default: '' },
  currentRole: { type: String, default: '' },
  company: { type: String, default: '' },
  summary: { type: String, required: true },
  story: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  isActive: { type: Boolean, default: true, index: true }
}, { timestamps: true });

// --- 5. Alumni Stack (Distinguished Alumni) ---
const alumniStackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  batch: { type: String, required: true },
  year: { type: String, required: true },
  company: { type: String, required: true },
  position: { type: String, required: true },
  location: { type: String, required: true },
  linkedinProfile: { type: String, default: '' },
  image: { type: String, default: '' },
  achievements: [{ type: String }],
  description: { type: String, default: '' },
  isActive: { type: Boolean, default: true, index: true }
}, { timestamps: true });

// --- 6. Notification / Ticker Model ---
const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  link: { type: String, default: '' },
  important: { type: Boolean, default: false },
  visible: { type: Boolean, default: true, index: true }
}, { timestamps: true });

// --- 7. Gallery Image Model ---
const galleryImageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  imageUrl: { type: String, required: true },
  category: { type: String, default: 'general' }
}, { timestamps: true });

// --- 8. Heritage Event Model ---
const heritageEventSchema = new mongoose.Schema({
  campusName: { type: String, required: true },
  location: { type: String, required: true },
  documentUrl: { type: String, default: '/images/invetation/GVP-SriRama-Intivation-1.pdf' },
  subEvents: [{
    title: { type: String, required: true },
    dateString: { type: String, required: true }
  }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// --- 9. Sponsor & Partner Model ---
const sponsorSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  imageUrl: { type: String, required: true },
  url: { type: String, default: '' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

// --- 10. Entrepreneur (Corporate Connect) Model ---
const entrepreneurSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  websiteUrl: { type: String, default: '' },
  imageUrl: { type: String, required: true },
  gradient: { type: String, default: 'blue' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

// --- 11. Contact Inquiry Model ---
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, default: '' },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['general', 'alumni', 'events', 'careers', 'other'], default: 'general' },
  isRead: { type: Boolean, default: false, index: true }
}, { timestamps: true });

// --- 12. Newsletter Subscriber Model ---
const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, default: '' },
  subscribedAt: { type: Date, default: Date.now }
});

// --- 13. Alumni Profile (from Souvenir Excel) ---
const alumniProfileSchema = new mongoose.Schema({
  year: { type: String, required: true, trim: true, index: true },
  course: { type: String, required: true, trim: true, index: true },
  regNo: { type: String, required: true, trim: true, index: true },
  name: { type: String, required: true, trim: true, index: true },
  batch: { type: String, default: '', trim: true },
  college: { type: String, default: '', trim: true },
  parentName: { type: String, default: '', trim: true },
  fatherName: { type: String, default: '', trim: true },
  birthday: { type: String, default: '', trim: true },
  interests: { type: String, default: '', trim: true },
  journey: { type: String, default: '', trim: true },
  support: { type: String, default: '', trim: true },
  whatsapp: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  photoUrl: { type: String, default: '', trim: true },
  source: { type: String, default: 'excel', trim: true }
}, { timestamps: true });

alumniProfileSchema.index({ year: 1, course: 1 });
alumniProfileSchema.index({ year: 1, course: 1, regNo: 1 });
alumniProfileSchema.index({ year: 1, course: 1, regNo: 1, name: 1 }, { unique: true });

// --- 14. Course Offered (from Year-wise Programs Excel) ---
const courseOfferedSchema = new mongoose.Schema({
  year: { type: Number, required: true, index: true },
  degree: { type: String, required: true, trim: true, index: true },
  specialization: { type: String, default: '', trim: true },
  institution: { type: String, default: '', trim: true },
  remarks: { type: String, default: '', trim: true }
}, { timestamps: true });

courseOfferedSchema.index({ year: 1, degree: 1 });

module.exports = {
  User: mongoose.models.User || mongoose.model('User', userSchema),
  AlumniRecord: mongoose.models.AlumniRecord || mongoose.model('AlumniRecord', alumniRecordSchema),
  Event: mongoose.models.Event || mongoose.model('Event', eventSchema),
  AlumniStory: mongoose.models.AlumniStory || mongoose.model('AlumniStory', alumniStorySchema),
  AlumniStack: mongoose.models.AlumniStack || mongoose.model('AlumniStack', alumniStackSchema),
  Notification: mongoose.models.Notification || mongoose.model('Notification', notificationSchema),
  GalleryImage: mongoose.models.GalleryImage || mongoose.model('GalleryImage', galleryImageSchema),
  HeritageEvent: mongoose.models.HeritageEvent || mongoose.model('HeritageEvent', heritageEventSchema),
  Sponsor: mongoose.models.Sponsor || mongoose.model('Sponsor', sponsorSchema),
  Entrepreneur: mongoose.models.Entrepreneur || mongoose.model('Entrepreneur', entrepreneurSchema),
  Contact: mongoose.models.Contact || mongoose.model('Contact', contactSchema),
  Subscriber: mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema),
  AlumniProfile: mongoose.models.AlumniProfile || mongoose.model('AlumniProfile', alumniProfileSchema),
  CourseOffered: mongoose.models.CourseOffered || mongoose.model('CourseOffered', courseOfferedSchema)
};
