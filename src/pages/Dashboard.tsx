// src/pages/Dashboard.tsx
import {
  useAuthUser,
  useAuthLoading,
  useAuthActions,
} from '@/stores/authStore';
import { Spinner } from '@/components/ui/spinner';
import { useEffect } from 'react';
import { useLogout } from '@/API/hooks/useAuth';

const Dashboard = () => {
  const user = useAuthUser();
  const isLoading = useAuthLoading();
  const { fetchUser } = useAuthActions();
  const { handleLogout } = useLogout();

  useEffect(() => {
    if (!user && !isLoading) {
      fetchUser();
    }
  }, [user, isLoading, fetchUser]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Please log in to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center gap-4 mb-4">
          {user.avatarUrl && (
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              className="w-16 h-16 rounded-full object-cover"
            />
          )}
          <div>
            <h2 className="text-xl font-semibold">{user.fullName}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-500">Username</p>
            <p className="font-medium">{user.username || 'Not set'}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-medium capitalize">{user.role}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-500">Verified</p>
            <p className="font-medium">
              {user.isVerified ? '✅ Yes' : '❌ No'}
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-500">Active</p>
            <p className="font-medium">{user.isActive ? '✅ Yes' : '❌ No'}</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
