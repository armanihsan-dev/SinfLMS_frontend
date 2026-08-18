// src/hooks/useToast.ts
import { useToast as useToastManager } from '@/components/ui/toast';

export interface ToastOptions {
    title: string;
    description?: string;
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export function useToast() {
    const toast = useToastManager();

    const showSuccess = (title: string, description?: string, options?: Partial<ToastOptions>) => {
        return toast.success(title, description, options);
    };

    const showError = (title: string, description?: string, options?: Partial<ToastOptions>) => {
        return toast.error(title, description, options);
    };

    const showWarning = (title: string, description?: string, options?: Partial<ToastOptions>) => {
        return toast.warning(title, description, options);
    };

    const showInfo = (title: string, description?: string, options?: Partial<ToastOptions>) => {
        return toast.info(title, description, options);
    };

    const showToast = (options: ToastOptions) => {
        return toast.add(options);
    };

    return {
        showSuccess,
        showError,
        showWarning,
        showInfo,
        showToast,
        close: toast.close,
        clear: toast.clear,
    };
}