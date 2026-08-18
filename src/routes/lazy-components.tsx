// src/routes/lazy-components.tsx
import { lazy } from 'react';

// All lazy components in one file

export const Home = lazy(() => import('@/pages/Home'));
export const Login = lazy(() => import('@/pages/Login'));
export const Register = lazy(() => import('@/pages/Register'));
export const Dashboard = lazy(() => import('@/pages/Dashboard'));
export const NotFound = lazy(() => import('@/components/common/NotFound'));

// Admin pages (future)
// export const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'));
// export const AdminUsers = lazy(() => import('../pages/admin/Users'));
// export const AdminSettings = lazy(() => import('../pages/admin/Settings'));
