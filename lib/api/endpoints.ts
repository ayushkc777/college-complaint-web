
export const API = {
    AUTH: {
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
        UPDATE: (id: string) => `/api/auth/${id}`,
    },
    ADMIN: {
        USERS: '/api/admin/users',
    },
    COMPLAINTS: '/api/complaints',
}
