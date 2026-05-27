export const ADMIN_EMAIL = 'admin@restaurante.com'
export const ADMIN_PASSWORD = '123456'
export const ADMIN_SESSION_KEY = 'brasa_admin_session'

export const isAdminAuthenticated = () =>
  window.localStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated'
