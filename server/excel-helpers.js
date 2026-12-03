/**
 * Shared Excel cell/row parsing helpers for Souvenir and batch workbooks.
 */

function extractYear(batchStr) {
  if (!batchStr) return 'N/A';
  const s = String(batchStr).trim();
  const fourDigit = s.match(/(\d{4})/);
  if (fourDigit) return fourDigit[1];

  // Handle 2-digit batch years such as "89 - 92" or "92"
  const twoDigit = s.match(/\b(\d{2})\b/);
  if (twoDigit) {
    const yy = Number(twoDigit[1]);
    return String(yy >= 50 ? 1900 + yy : 2000 + yy);
  }
  return 'N/A';
}

function cellText(value) {
  if (value === null || value === undefined) return '';
  if (value instanceof Date) return value.toISOString().split('T')[0];
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value).trim();
  if (value.text) return String(value.text).trim();
  if (value.richText) return value.richText.map((r) => r.text || '').join('').trim();
  if (value.result !== undefined) return cellText(value.result);
  return String(value).trim();
}

function cellLink(value) {
  if (!value) return '';
  if (typeof value === 'object' && value.hyperlink) return String(value.hyperlink).trim();
  return cellText(value);
}

function normalizeCourse(stream) {
  const cleaned = cellText(stream).replace(/\s+/g, ' ');
  return cleaned || 'Not Specified';
}

/**
 * Parse a worksheet into normalized AlumniProfile entries.
 * Supports both Souvenir Form Responses format and batch data_format sheets.
 */
function parseAlumniWorksheet(ws, { source = 'excel', startSequence = 1 } = {}) {
  if (!ws || ws.rowCount < 2) return [];

  const headerMap = {};
  ws.getRow(1).eachCell((cell, colNumber) => {
    const label = cellText(cell.value).toLowerCase();
    if (label) headerMap[colNumber] = label;
  });

  const findCol = (...patterns) => {
    for (const [col, label] of Object.entries(headerMap)) {
      if (patterns.some((p) => label.includes(p))) return Number(col);
    }
    return null;
  };

  const isBatchFormat = Boolean(findCol('regd no', 'roll no') || findCol('year of commencement'));

  const cols = isBatchFormat
    ? {
        name: findCol('name'),
        batch: findCol('year of commencement', 'year', 'batch'),
        course: findCol('course offered', 'course', 'degree'),
        specialization: findCol('specialization', 'branch', 'stream'),
        regNo: findCol('regd no', 'roll no', 'regno'),
        email: findCol('email'),
        whatsapp: findCol('whatsapp', 'phone', 'mobile'),
        college: findCol('college', 'campus', 'institution')
      }
    : {
        name: findCol('full name', 'name') || 2,
        photoUrl: findCol('photograph', 'photo') || 3,
        college: findCol('college', 'campus') || 4,
        batch: findCol('batch', 'year') || 5,
        course: findCol('stream', 'course', 'branch') || 6,
        parentName: findCol('parent', 'spouse') || 7,
        fatherName: findCol('father') || 8,
        birthday: findCol('birthday', 'dob') || 9,
        interests: findCol('interest', 'accomplish') || 10,
        journey: findCol('journey', 'career', 'professional') || 11,
        support: findCol('support') || 12,
        whatsapp: findCol('whatsapp', 'phone', 'mobile') || 13,
        email: findCol('email') || 14,
        regNo: findCol('regd', 'reg no', 'regno', 'roll')
      };

  const profiles = [];
  let seq = startSequence;

  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;

    const name = cols.name ? cellText(row.getCell(cols.name).value) : '';
    const batch = cols.batch ? cellText(row.getCell(cols.batch).value) : '';
    const rawCourse = cols.course ? cellText(row.getCell(cols.course).value) : '';
    const spec = cols.specialization ? cellText(row.getCell(cols.specialization).value) : '';
    const email = cols.email ? cellText(row.getCell(cols.email).value).toLowerCase() : '';
    const whatsapp = cols.whatsapp ? cellText(row.getCell(cols.whatsapp).value) : '';

    if (!name && !batch && !rawCourse && !email && !whatsapp) return;

    const year = extractYear(batch);
    const combinedCourse = spec && rawCourse ? `${rawCourse} - ${spec}` : (rawCourse || spec);
    const course = normalizeCourse(combinedCourse);

    const existingRegNo = cols.regNo ? cellText(row.getCell(cols.regNo).value) : '';
    const yearPrefix = /^\d{4}$/.test(year) ? year : 'MISC';
    const regNo = existingRegNo || `GVP${yearPrefix}${String(seq).padStart(4, '0')}`;
    seq++;

    profiles.push({
      year,
      course,
      regNo,
      name: name || 'Unnamed Alumnus',
      batch,
      college: cols.college ? cellText(row.getCell(cols.college).value) : '',
      parentName: cols.parentName ? cellText(row.getCell(cols.parentName).value) : '',
      fatherName: cols.fatherName ? cellText(row.getCell(cols.fatherName).value) : '',
      birthday: cols.birthday ? cellText(row.getCell(cols.birthday).value) : '',
      interests: cols.interests ? cellText(row.getCell(cols.interests).value) : '',
      journey: cols.journey ? cellText(row.getCell(cols.journey).value) : '',
      support: cols.support ? cellText(row.getCell(cols.support).value) : '',
      whatsapp,
      email,
      photoUrl: cols.photoUrl ? cellLink(row.getCell(cols.photoUrl).value) : '',
      source
    });
  });

  return profiles;
}

module.exports = {
  extractYear,
  cellText,
  cellLink,
  normalizeCourse,
  parseAlumniWorksheet
};
