import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor untuk menambahkan token jika ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data: { username: string; password: string }) =>
    api.post('/login', data),
  logout: () => api.post('/logout'),
};

export const barangAPI = {
  getAll: () => api.get('/barang'),
  getById: (id: number) => api.get(`/barang/${id}`),
  create: (data: FormData) => api.post('/barang', data),
  update: (id: number, data: FormData) => api.post(`/barang/${id}`, data),
  delete: (id: number) => api.delete(`/barang/${id}`),
};

export const kategoriAPI = {
  getAll: () => api.get('/kategori'),
  create: (data: { nama_kategori: string }) => api.post('/kategori', data),
  update: (id: number, data: { nama_kategori: string }) => 
    api.put(`/kategori/${id}`, data),
  delete: (id: number) => api.delete(`/kategori/${id}`),
};

export const diskonAPI = {
  getAll: () => api.get('/diskon'),
  create: (data: { id_barang: number; diskon: number }) => 
    api.post('/diskon', data),
  update: (id: number, data: { id_barang: number; diskon: number }) =>
    api.put(`/diskon/${id}`, data),
  delete: (id: number) => api.delete(`/diskon/${id}`),
};

export const pembayaranAPI = {
  getAll: () => api.get('/pembayaran'),
  create: (data: any) => api.post('/pembayaran', data),
  delete: (id: number) => api.delete(`/pembayaran/${id}`),
};

export const userAPI = {
  getProfile: (id: number) => api.get(`/user/${id}`),
  updateProfile: (id: number, data: any) => api.put(`/user/${id}`, data),
  updatePhoto: (id: number, data: FormData) => 
    api.post(`/user/${id}/photo`, data),
};

export default api;