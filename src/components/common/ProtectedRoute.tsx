// src/components/common/ProtectedRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { Spinner } from '../ui/spinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);
  const hasAttemptedFetch = useAuthStore((state) => state.hasAttemptedFetch);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="size-10" />
      </div>
    );
  }

  if (!hasAttemptedFetch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="size-10" />
      </div>
    );
  }

  // After we've attempted to fetch, check if user exists
  if (!user) {
    console.log('❌ No user session, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
