import axios from 'axios'
import { auth } from './firebase'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser
  if (user) {
    try {
      const token = await user.getIdToken()
      config.headers.Authorization = `Bearer ${token}`
    } catch (error) {
      console.error('Error getting auth token:', error)
    }
  }
  return config
})

export const catalogueApi = {
  getAll: (params?: { category?: string; search?: string; page?: number }) =>
    api.get('/catalogue', { params }),
  getById: (id: string) => api.get(`/catalogue/${id}`),
}

export const generationApi = {
  generate: (data: FormData) =>
    api.post('/generations', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getHistory: () => api.get('/generations'),
  getById: (id: string) => api.get(`/generations/${id}`),
  delete: (id: string) => api.delete(`/generations/${id}`),
}

export const uploadApi = {
  upload: (file: File) => {
    const formData = new FormData()
    formData.append('image', file)
    return api.post('/upload/validate', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export default api

