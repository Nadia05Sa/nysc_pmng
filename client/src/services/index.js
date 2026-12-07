import { apiClient } from './apiClient';

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (data) => apiClient.post('/auth/register', data),
  me: () => apiClient.get('/users/me'),
  updateProfile: (data) => apiClient.patch('/users/me', data),
  refresh: () => apiClient.post('/auth/refresh'),
};

export const userService = {
  getProfile: () => apiClient.get('/users/me'),
  updateProfile: (data) => apiClient.patch('/users/me', data),
  listPediatras: () => apiClient.get('/users/pediatras'),
};

export const minorService = {
  list: () => apiClient.get('/tutor/minors'),
  listForPediatra: () => apiClient.get('/pediatra/minors'),
  create: (data) => apiClient.post('/tutor/minors', data),
  get: (id) => apiClient.get(`/minors/${id}`),
  update: (id, data) => apiClient.patch(`/minors/${id}`, data),
  record: (id) => apiClient.get(`/minors/${id}/record`),
};

export const appointmentService = {
  availability: (pediatraId) =>
    apiClient.get(`/appointments/availability?pediatraId=${encodeURIComponent(pediatraId)}`),
  list: () => apiClient.get('/appointments'),
  get: (id) => apiClient.get(`/appointments/${id}`),
  create: (data) => apiClient.post('/appointments', data),
  cancel: (id) => apiClient.patch(`/appointments/${id}/cancel`),
  reschedule: (id, data) => apiClient.patch(`/appointments/${id}/reschedule`, data),
};

export const consultationService = {
  create: (data) => apiClient.post('/consultations', data),
};

export const growthService = {
  list: (minorId) => apiClient.get(`/minors/${minorId}/growth`),
  create: (minorId, data) => apiClient.post(`/minors/${minorId}/growth`, data),
};

export const vaccinationService = {
  list: (minorId) => apiClient.get(`/minors/${minorId}/vaccinations`),
  create: (minorId, data) => apiClient.post(`/minors/${minorId}/vaccinations`, data),
};

export const adminService = {
  users: () => apiClient.get('/admin/users'),
  createUser: (data) => apiClient.post('/admin/users', data),
  updateUser: (id, data) => apiClient.put(`/admin/users/${id}`, data),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),
  pediatras: () => apiClient.get('/admin/pediatras'),
  agenda: () => apiClient.get('/admin/schedules'),
  catalogos: () => apiClient.get('/admin/catalogos'),
  createCatalogo: (data) => apiClient.post('/admin/catalogos', data),
  updateCatalogo: (id, data) => apiClient.put(`/admin/catalogos/${id}`, data),
  deleteCatalogo: (id) => apiClient.delete(`/admin/catalogos/${id}`),
  auditoria: () => apiClient.get('/admin/auditoria'),
};
