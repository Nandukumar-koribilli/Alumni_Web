// High-speed lightweight API client using native fetch
const API_URL = '/api';

export const getAuthToken = () => {
  return localStorage.getItem('gvp_token') || sessionStorage.getItem('gvp_token');
};

export const setAuthToken = (token, remember = true) => {
  if (remember) {
    localStorage.setItem('gvp_token', token);
  } else {
    sessionStorage.setItem('gvp_token', token);
  }
};

export const clearAuthToken = () => {
  localStorage.removeItem('gvp_token');
  sessionStorage.removeItem('gvp_token');
};

const request = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { 'x-auth-token': token } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'An error occurred');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

// --- API Methods ---
export const api = {
  // Auth
  login: (creds) => request('/auth/login', { method: 'POST', body: JSON.stringify(creds) }),
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => request('/auth/me'),
  updateProfile: (data) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  getAdminUsers: () => request('/auth/users'),

  // Alumni Directory
  getAlumniSummary: () => request('/alumni-records/summary'),
  getAlumniRecords: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/alumni-records?${query}`);
  },
  getMyRecord: () => request('/alumni-records/me'),
  saveMyRecord: (data) => request('/alumni-records/me', { method: 'PUT', body: JSON.stringify(data) }),

  // Events & Reunions
  getEvents: () => request('/events'),
  getEventById: (id) => request(`/events/${id}`),
  registerForEvent: (id, data) => request(`/events/${id}/register`, { method: 'POST', body: JSON.stringify(data) }),
  createEvent: (data) => request('/events', { method: 'POST', body: JSON.stringify(data) }),
  deleteEvent: (id) => request(`/events/${id}`, { method: 'DELETE' }),

  // Stories
  getStories: () => request('/stories'),
  createStory: (data) => request('/stories', { method: 'POST', body: JSON.stringify(data) }),
  deleteStory: (id) => request(`/stories/${id}`, { method: 'DELETE' }),

  // Tickers / Notifications
  getNotifications: () => request('/notifications'),
  createNotification: (data) => request('/notifications', { method: 'POST', body: JSON.stringify(data) }),
  deleteNotification: (id) => request(`/notifications/${id}`, { method: 'DELETE' }),

  // Gallery & Media
  getGallery: () => request('/gallery'),
  getHeritage: () => request('/heritage'),
  getSponsors: () => request('/sponsors'),
  getEntrepreneurs: () => request('/entrepreneurs'),

  // Contact & Newsletter
  sendContact: (data) => request('/contacts', { method: 'POST', body: JSON.stringify(data) }),
  getContacts: () => request('/contacts/admin/all'),
  subscribeNewsletter: (data) => request('/subscribers', { method: 'POST', body: JSON.stringify(data) }),
  getSubscribers: () => request('/subscribers/admin/all'),

  // Alumni Dropdown Login (Cascading)
  getLoginYears: () => request('/alumni-login/years'),
  getLoginCourses: (year) => request(`/alumni-login/courses?year=${encodeURIComponent(year)}`),
  getLoginRegNos: (year, course) => request(`/alumni-login/regnos?year=${encodeURIComponent(year)}&course=${encodeURIComponent(course)}`),
  getLoginNames: (year, course, regNo) => request(`/alumni-login/names?year=${encodeURIComponent(year)}&course=${encodeURIComponent(course)}&regNo=${encodeURIComponent(regNo)}`),
  alumniLogin: (data) => request('/auth/alumni-login', { method: 'POST', body: JSON.stringify(data) }),

  // Admin Excel Persons & Import/Export
  getExcelPersons: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/admin/excel-persons?${query}`);
  },
  addExcelPerson: (data) => request('/admin/excel-persons', { method: 'POST', body: JSON.stringify(data) }),
  deleteExcelPerson: (id) => request(`/admin/excel-persons/${id}`, { method: 'DELETE' }),
  uploadExcelFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/admin/excel-upload', { method: 'POST', body: formData });
  },
  downloadExcelFile: async () => {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}/admin/excel-export`, {
      headers: token ? { 'x-auth-token': token } : {}
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || 'Failed to download Excel file');
    }
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gvp-alumni-excel-data.xlsx';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }
};
