

// src/services/auth.service.ts

import apiClient from "../API/client";
import { endpoints } from "../API/endpoints";
import type { LoginFormData, RegisterFormData } from "../schemas/auth.schema";
import type { LoginResponse, RegisterResponse, User } from "../types";


export const authService = {
    register: async (userData: RegisterFormData): Promise<RegisterResponse> => {
        const response = await apiClient.post<RegisterResponse>(
            endpoints.auth.register,
            userData
        );
        return response.data;   
    },

    login: async (credentials: LoginFormData): Promise<LoginResponse> => {
        const response = await apiClient.post<LoginResponse>(
            endpoints.auth.login,
            credentials
        );
        return response.data;
    },

    logout: async (): Promise<{ success: boolean; message: string }> => {
        const response = await apiClient.post<{ success: boolean; message: string }>(
            endpoints.auth.logout
        );
        return response.data;
    },

    getCurrentUser: async (): Promise<{ success: boolean; user: User }> => {
        const response = await apiClient.get<{ success: boolean; user: User }>(
            endpoints.auth.me
        );
        return response.data;
    },
};