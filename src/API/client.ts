// src/api/client.ts
import axios, { AxiosError, type AxiosInstance } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3900/api/v1';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // This ensures cookies are sent with requests
});

// Response interceptor - Handle 401 Unauthorized
apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        // If server returns 401, redirect to login
        if (error.response?.status === 401) {
            // Redirect to login
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiClient;