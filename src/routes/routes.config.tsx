// src/routes/routes.config.tsx

import { type RouteObject } from 'react-router-dom';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { LazyWrapper } from '@/components/common/LazyWrapper';
import { Dashboard, Home, Login, NotFound, Register } from './lazy-components';

//  Public routes
const publicRoutes: RouteObject[] = [
  {
    path: '/',
    element: (
      <LazyWrapper>
        <Home />
      </LazyWrapper>
    ),
  },
  {
    path: '/login',
    element: (
      <LazyWrapper>
        <Login />
      </LazyWrapper>
    ),
  },
  {
    path: '/register',
    element: (
      <LazyWrapper>
        <Register />
      </LazyWrapper>
    ),
  },
];
//  Protected routes
const protectedRoutes: RouteObject[] = [
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <LazyWrapper>
          <Dashboard />
        </LazyWrapper>
      </ProtectedRoute>
    ),
  },
];
// const adminRoutes: RouteObject[] = [
//   {
//     path: '/admin',
//     element: (
//       <ProtectedRoute adminOnly>
//         <LazyWrapper>
//           <AdminDashboard />
//         </LazyWrapper>
//       </ProtectedRoute>
//     ),
//     children: [
//       {
//         path: 'users',
//         element: (
//           <LazyWrapper>
//             <AdminUsers />
//           </LazyWrapper>
//         ),
//       },
//       {
//         path: 'settings',
//         element: (
//           <LazyWrapper>
//             <AdminSettings />
//           </LazyWrapper>
//         ),
//       },
//     ],
//   },
// ];
// Combine all routes
export const appRoutes: RouteObject[] = [
  ...publicRoutes,
  ...protectedRoutes,
  //   ...adminRoutes,
  {
    path: '*', // 404 - must be last
    element: (
      <LazyWrapper>
        <NotFound />
      </LazyWrapper>
    ),
  },
];
