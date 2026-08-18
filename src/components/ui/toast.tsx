// src/components/ui/toast.tsx
import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ToastProps {
    id?: string;
    title?: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    variant?: 'default' | 'destructive' | 'success' | 'warning';
    duration?: number;
    onClose?: () => void;
    className?: string;
}

interface ToastState {
    toasts: ToastProps[];
}

class ToastManager {
    private listeners: ((state: ToastState) => void)[] = [];
    private state: ToastState = { toasts: [] };
    private idCounter = 0;

    subscribe(listener: (state: ToastState) => void) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    getState() {
        return this.state;
    }

    add(toast: Omit<ToastProps, 'id'>) {
        const id = String(++this.idCounter);
        const newToast = { ...toast, id };
        
        this.state = {
            toasts: [...this.state.toasts, newToast],
        };
        this.notify();

        // Auto-remove after duration (default: 5 seconds)
        const duration = toast.duration || 5000;
        if (duration > 0) {
            setTimeout(() => {
                this.close(id);
            }, duration);
        }

        return id;
    }

    close(id: string) {
        this.state = {
            toasts: this.state.toasts.filter(t => t.id !== id),
        };
        this.notify();
    }

    clear() {
        this.state = { toasts: [] };
        this.notify();
    }

    private notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Helper methods
    success(title: string, description?: string, options?: Partial<ToastProps>) {
        return this.add({
            title,
            description,
            variant: 'success',
            ...options,
        });
    }

    error(title: string, description?: string, options?: Partial<ToastProps>) {
        return this.add({
            title,
            description,
            variant: 'destructive',
            ...options,
        });
    }

    warning(title: string, description?: string, options?: Partial<ToastProps>) {
        return this.add({
            title,
            description,
            variant: 'warning',
            ...options,
        });
    }

    info(title: string, description?: string, options?: Partial<ToastProps>) {
        return this.add({
            title,
            description,
            variant: 'default',
            ...options,
        });
    }
}

export const toastManager = new ToastManager();

// Toast Provider Component
export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<ToastProps[]>([]);

    React.useEffect(() => {
        const unsubscribe = toastManager.subscribe((state) => {
            setToasts(state.toasts);
        });
        return unsubscribe;
    }, []);

    return (
        <>
            {children}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md w-full">
                {toasts.map((toast) => (
                    <Toast key={toast.id} {...toast} />
                ))}
            </div>
        </>
    );
}

// Individual Toast Component
function Toast({ id, title, description, action, variant = 'default', onClose }: ToastProps) {
    const handleClose = () => {
        if (id) {
            toastManager.close(id);
        }
        onClose?.();
    };

    const variantStyles = {
        default: 'bg-white border-gray-200 text-gray-900',
        destructive: 'bg-red-50 border-red-200 text-red-900',
        success: 'bg-green-50 border-green-200 text-green-900',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    };

    const iconMap = {
        default: '📋',
        destructive: '❌',
        success: '✅',
        warning: '⚠️',
    };

    return (
        <div
            className={cn(
                'flex items-start gap-3 p-4 rounded-lg border shadow-lg transition-all animate-in slide-in-from-right-5',
                variantStyles[variant]
            )}
        >
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{iconMap[variant]}</span>
                    {title && <h4 className="font-semibold text-sm">{title}</h4>}
                </div>
                {description && <p className="text-sm mt-1">{description}</p>}
                {action && (
                    <button
                        onClick={action.onClick}
                        className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                    >
                        {action.label}
                    </button>
                )}
            </div>
            <button
                onClick={handleClose}
                className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close toast"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}

// Hook to use toast
export function useToast() {
    return {
        add: toastManager.add.bind(toastManager),
        close: toastManager.close.bind(toastManager),
        clear: toastManager.clear.bind(toastManager),
        success: toastManager.success.bind(toastManager),
        error: toastManager.error.bind(toastManager),
        warning: toastManager.warning.bind(toastManager),
        info: toastManager.info.bind(toastManager),
    };
}