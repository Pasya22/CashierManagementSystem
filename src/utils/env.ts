export const env = {
    API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    APP_NAME: import.meta.env.VITE_APP_NAME || 'POS System',
    UPLOAD_URL: import.meta.env.VITE_UPLOAD_URL || 'http://localhost:8000/api/upload',
    PROFIL_URL: import.meta.env.VITE_PROFIL_URL || 'http://localhost:8000/profil',
} as const;