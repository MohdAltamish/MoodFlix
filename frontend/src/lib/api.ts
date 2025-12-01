import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const authApi = {
  signup: (data: { username: string; email: string; password: string }) =>
    api.post('/auth/signup', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  refresh: () => api.post('/auth/refresh'),
}

// Rooms endpoints
export const roomsApi = {
  create: (data: any) => api.post('/rooms', data),
  get: (id: string) => api.get(`/rooms/${id}`),
  list: (params?: any) => api.get('/rooms', { params }),
  join: (id: string, password?: string) =>
    api.post(`/rooms/${id}/join`, { password }),
  leave: (id: string) => api.post(`/rooms/${id}/leave`),
  update: (id: string, data: any) => api.patch(`/rooms/${id}`, data),
  delete: (id: string) => api.delete(`/rooms/${id}`),
}

// Playback endpoints
export const playbackApi = {
  get: (roomId: string) => api.get(`/rooms/${roomId}/playback`),
  set: (roomId: string, data: any) =>
    api.post(`/rooms/${roomId}/playback/set`, data),
}

// Queue endpoints
export const queueApi = {
  get: (roomId: string) => api.get(`/rooms/${roomId}/queue`),
  add: (roomId: string, data: any) => api.post(`/rooms/${roomId}/queue`, data),
  update: (roomId: string, queueItemId: string, data: any) =>
    api.patch(`/rooms/${roomId}/queue/${queueItemId}`, data),
  delete: (roomId: string, queueItemId: string) =>
    api.delete(`/rooms/${roomId}/queue/${queueItemId}`),
}

// Chat endpoints
export const chatApi = {
  getMessages: (roomId: string, params?: any) =>
    api.get(`/rooms/${roomId}/messages`, { params }),
  sendMessage: (roomId: string, data: any) =>
    api.post(`/rooms/${roomId}/messages`, data),
}

// AI endpoints
export const aiApi = {
  getRecommendations: (data: any) =>
    api.post('/ai/recommendations', data),
}

