'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';
import { AuthProvider } from '@/context/AuthContext';
import { PostProvider } from '@/context/PostContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthProvider>
        <PostProvider>
          {children}
        </PostProvider>
      </AuthProvider>
    </SessionProvider>
  );
}
