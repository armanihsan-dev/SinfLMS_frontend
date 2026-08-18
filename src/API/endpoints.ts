

// src/api/endpoints.ts
export const endpoints = {
    auth: {
        register: '/auth/register',
        login: '/auth/login',
        logout: '/auth/logout',
        me: '/auth/me',
    },
    users: {
        profile: '/users/profile',
        update: '/users/update',
    },
    courses: {
        list: '/courses',
        detail: (id: string) => `/courses/${id}`,
        create: '/courses',
        update: (id: string) => `/courses/${id}`,
        delete: (id: string) => `/courses/${id}`,
    },
} as const;

export type Endpoints = typeof endpoints;
