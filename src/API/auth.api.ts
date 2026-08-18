// src/api/auth.api.ts

import apiClient from "./client";

export const authApi = {
    googleLogin: (token: string) =>
        apiClient.post('/auth/google', { token }),
    githubLogin: (code: string) =>
        apiClient.post('/auth/github', { code }),
};