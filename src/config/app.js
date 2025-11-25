export const APP_CONFIG = {
  name: 'BitrixForum',
  version: '1.0.0',
  features: {
    auth: true,
    notifications: true,
    realtime: false, // Пока отключено
    fileUpload: false
  },
  limits: {
    maxPostLength: 10000,
    maxTopicsPerPage: 20,
    maxPostsPerPage: 10
  }
}