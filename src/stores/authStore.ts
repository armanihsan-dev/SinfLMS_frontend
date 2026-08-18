// src/stores/authStore.ts
import { create } from 'zustand';
import { authService } from '../services/auth.service';
import type { LoginFormData, RegisterFormData } from '../schemas/auth.schema';
import type { User } from '../types';
import { authApi } from '@/API/auth.api';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    hasAttemptedFetch: boolean;


    // Actions
    googleLogin: (token: string) => Promise<void>;


    login: (data: LoginFormData) => Promise<{ success: boolean; message?: string }>;
    register: (data: RegisterFormData) => Promise<{ success: boolean; message?: string }>;
    logout: () => Promise<void>;
    fetchUser: () => Promise<void>;
    clearError: () => void;
    reset: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isLoading: false,
    error: null,
    hasAttemptedFetch: false,  // NEW: Initialize flag

    login: async (data: LoginFormData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authService.login(data);
            if (response.success && response.user) {
                set({
                    user: response.user,
                    isLoading: false,
                    error: null,
                    hasAttemptedFetch: true,  // ✅ Mark login as successful
                });
                return { success: true };
            } else {
                const errorMsg = response.message || 'Login failed';
                set({
                    error: errorMsg,
                    isLoading: false,
                });
                return { success: false, message: errorMsg };
            }
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || error.message || 'Login failed';
            set({
                error: errorMsg,
                isLoading: false,
            });
            throw error; // Re-throw for component to handle
        }
    },

    googleLogin: async (token: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authApi.googleLogin(token);
            console.log(' Google API Response:', response.data);  // DEBUG

            // Handle different response structures
            const userData = response.data.user || response.data;
            console.log('Extracted User Data:', userData);  // DEBUG

            set({
                user: userData,
                isLoading: false,
                hasAttemptedFetch: true,  //  Mark Google login as successful
            });
            console.log('✅ Store Updated with user:', userData);  // DEBUG
        } catch (error: any) {
            console.error('Google login error:', error);  // DEBUG
            set({
                error: error.response?.data?.message || 'Google login failed',
                isLoading: false,
            });
            throw error;
        }
    },

    register: async (data: RegisterFormData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authService.register(data);
            if (response.success) {
                set({
                    isLoading: false,
                    error: null,
                });
                return { success: true };
            } else {
                const errorMsg = response.message || 'Registration failed';
                set({
                    error: errorMsg,
                    isLoading: false,
                });
                return { success: false, message: errorMsg };
            }
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || error.message || 'Registration failed';
            set({
                error: errorMsg,
                isLoading: false,
            });
            throw error; // Re-throw for component to handle
        }
    },

    logout: async () => {
        set({ isLoading: true });
        try {
            await authService.logout();
            set({
                user: null,
                isLoading: false,
                error: null,
                hasAttemptedFetch: false,
            });
        } catch (error: any) {
            set({
                error: 'Logout failed',
                isLoading: false,
            });
        }
    },

    fetchUser: async () => {
        set({ isLoading: true });
        try {
            const response = await authService.getCurrentUser();
            if (response.success && response.user) {
                set({
                    user: response.user,
                    isLoading: false,
                    error: null,
                    hasAttemptedFetch: true,
                });
            } else {
                set({
                    user: null,
                    isLoading: false,
                    hasAttemptedFetch: true,
                });
            }
        } catch (error) {
            set({
                user: null,
                isLoading: false,
                hasAttemptedFetch: true,
            });
        }
    },

    clearError: () => set({ error: null }),

    reset: () => set({
        user: null,
        isLoading: false,
        error: null,
        hasAttemptedFetch: false,
    }),
}));


// Selectors
export const useAuthUser = () => useAuthStore((state) => state.user);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthError = () => useAuthStore((state) => state.error);
export const useAuthActions = () => {
    const store = useAuthStore();
    return {
        login: store.login,
        register: store.register,
        logout: store.logout,
        fetchUser: store.fetchUser,
        googleLogin: store.googleLogin,
        clearError: store.clearError,
        reset: store.reset,
    };
};


