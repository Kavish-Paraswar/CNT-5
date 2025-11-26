import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const studentService = {
  getAllStudents: () => api.get('/students'),
  getStudentById: (id) => api.get(`/students/${id}`),
  createStudent: (student) => api.post('/students', student),
  updateStudent: (id, student) => api.put(`/students/${id}`, student),
  deleteStudent: (id) => api.delete(`/students/${id}`),
};

export const subjectService = {
  getAllSubjects: () => api.get('/subjects'),
  getSubjectById: (id) => api.get(`/subjects/${id}`),
  createSubject: (subject) => api.post('/subjects', subject),
};

export const resultService = {
  getAllResults: () => api.get('/results'),
  getResultById: (id) => api.get(`/results/${id}`),
  getResultsByStudentId: (studentId) => api.get(`/results/student/${studentId}`),
  createResult: (result) => api.post('/results', result),
  updateResult: (id, result) => api.put(`/results/${id}`, result),
  deleteResult: (id) => api.delete(`/results/${id}`),
  getStudentReport: (studentId) => api.get(`/report/student/${studentId}`),
};

export default api;