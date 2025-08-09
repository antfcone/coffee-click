'use client';

import CustomLogin from '@/components/user-auth/CustomLogin';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <CustomLogin />
    </main>
  );
}
