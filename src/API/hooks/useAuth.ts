// src/api/hooks/useAuth.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth.service';
import { useAuthActions, useAuthStore } from '../../stores/authStore';
import { useToast } from '@/hooks';


export const authKeys = {
    all: ['auth'] as const,
    user: ['auth', 'user'] as const,
    profile: ['auth', 'profile'] as const,
    settings: ['auth', 'settings'] as const,
    sessions: ['auth', 'sessions'] as const,
};

export function useUser() {
    const { user } = useAuthStore();

    return useQuery({
        queryKey: authKeys.user,
        queryFn: authService.getCurrentUser,
        retry: false,
        staleTime: 5 * 60 * 1000,
        enabled: !user, // Only fetch if we don't have user data
    });
}

export function useRegister() {
    const navigate = useNavigate();
    const register = useAuthStore((state) => state.register);
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: register,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: authKeys.user });
            navigate('/login');
        },
    });
}

export function useLogin() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: login,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: authKeys.user });
            navigate('/dashboard');
        },
    });
}

export function useLogout() {
    const navigate = useNavigate();
    const { reset } = useAuthActions();
    const { showSuccess, showError } = useToast();

    const logoutMutation = useMutation({
        mutationFn: authService.logout,
        onSuccess: () => {
            reset(); // Clear all auth state
            showSuccess('Logged Out', 'You have been successfully logged out.');
            navigate('/login');
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Logout failed. Please try again.';
            showError('Logout Failed', message);
        },
    });

    return {
        handleLogout: logoutMutation.mutate,
        isLoggingOut: logoutMutation.isPending,
    };
}