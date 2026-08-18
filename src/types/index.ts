// src/types/index.ts
export interface User {
    id: string;
    email: string;
    fullName: string;
    username: string | null;
    role: string;
    avatarUrl: string | null;
    bio: string | null;
    isVerified: boolean;
    isActive: boolean;
    createdAt: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    user: User;
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    user: User;
}

export interface AuthError {
    success: false;
    message: string;
    errors?: Array<{ field: string; message: string }>;
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    errors?: Array<{ field: string; message: string }>;
}