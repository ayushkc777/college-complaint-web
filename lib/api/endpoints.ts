
export const API = {
    AUTH: {
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
        FORGOT_PASSWORD: '/api/auth/forgot-password',
        RESET_PASSWORD: '/api/auth/reset-password',
        UPDATE: (id: string) => `/api/auth/${id}`,
    },
    ADMIN: {
        USERS: '/api/admin/users',
    },
    COMPLAINTS: '/api/complaints',
}
