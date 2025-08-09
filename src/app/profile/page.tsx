'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import UserProfile from '@/components/user-auth/UserProfile';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <UserProfile />
      </main>
    </ProtectedRoute>
  );
} 