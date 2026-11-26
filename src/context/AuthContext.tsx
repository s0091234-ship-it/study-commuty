'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, UserRole } from '@/types';
import { getStoredCurrentUser, saveStoredCurrentUser } from '@/lib/storage';
import { signIn as nextAuthSignIn, signOut as nextAuthSignOut, useSession } from 'next-auth/react';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string) => Promise<boolean>;
  googleLogin: () => Promise<void>;
  signup: (name: string, email: string, handicap?: number) => Promise<void>;
  logout: () => void;
  switchDemoUser: (role: 'user' | 'admin') => void;
  updateUserStatus: (userId: string, status: 'active' | 'suspended') => Promise<void>;
  updateUserRole: (userId: string, role: UserRole) => Promise<void>;
  isAdmin: boolean;
  refreshUsers: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status: sessionStatus } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchUsers = async (): Promise<void> => {
    try {
      const res = await fetch('/api/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error('Failed to fetch users from database', err);
    }
  };

  useEffect(() => {
    fetch('/api/users')
      .then((res) => (res.ok ? res.json() : []))
      .then((loadedUsers: User[]) => {
        setUsers(loadedUsers);

        // If next-auth session is active, prioritize session user
        if (session?.user?.email) {
          const match = loadedUsers.find(
            (u) => u.email.toLowerCase() === session.user?.email?.toLowerCase()
          );
          if (match) {
            setUser(match);
            saveStoredCurrentUser(match);
            setIsLoaded(true);
            return;
          }
        }

        const stored = getStoredCurrentUser();
        if (stored && loadedUsers.some((u) => u.id === stored.id)) {
          const refreshed = loadedUsers.find((u) => u.id === stored.id)!;
          setUser(refreshed);
          saveStoredCurrentUser(refreshed);
        } else {
          // Default to demo general user (김버디)
          const defaultUser =
            loadedUsers.find((u) => u.id === 'user-1') || loadedUsers[0] || null;
          setUser(defaultUser);
          if (defaultUser) saveStoredCurrentUser(defaultUser);
        }
        setIsLoaded(true);
      })
      .catch((err) => {
        console.error('Init error', err);
        setIsLoaded(true);
      });
  }, [session]);

  const login = async (email: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'check-login', email }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || '로그인에 실패했습니다.');
        return false;
      }
      if (data.status === 'suspended') {
        alert('이 계정은 관리자에 의해 이용이 정지되었습니다.');
        return false;
      }
      setUser(data);
      saveStoredCurrentUser(data);
      await fetchUsers();
      return true;
    } catch (err: any) {
      alert('서버 연결 중 오류가 발생했습니다: ' + err.message);
      return false;
    }
  };

  const googleLogin = async () => {
    try {
      // Trigger NextAuth Google OAuth flow!
      await nextAuthSignIn('google');
    } catch (err) {
      console.error('Google login failed', err);
    }
  };

  const signup = async (name: string, email: string, handicap: number = 90) => {
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'signup', name, email, handicap }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || '회원가입에 실패했습니다.');
        return;
      }
      setUser(data);
      saveStoredCurrentUser(data);
      await fetchUsers();
    } catch (err: any) {
      alert('회원가입 오류: ' + err.message);
    }
  };

  const logout = async () => {
    setUser(null);
    saveStoredCurrentUser(null);
    if (session) {
      await nextAuthSignOut({ redirect: false });
    }
  };

  const switchDemoUser = (role: 'user' | 'admin') => {
    const target = users.find((u) => u.role === role);
    if (target) {
      setUser(target);
      saveStoredCurrentUser(target);
    }
  };

  const updateUserStatus = async (userId: string, status: 'active' | 'suspended') => {
    try {
      const res = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
        if (user?.id === userId) {
          setUser(updated);
          saveStoredCurrentUser(updated);
        }
      }
    } catch (err) {
      console.error('Failed to update user status', err);
    }
  };

  const updateUserRole = async (userId: string, role: UserRole) => {
    try {
      const res = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, role }),
      });
      if (res.ok) {
        const updated = await res.json();
        setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
        if (user?.id === userId) {
          setUser(updated);
          saveStoredCurrentUser(updated);
        }
      }
    } catch (err) {
      console.error('Failed to update user role', err);
    }
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        login,
        googleLogin,
        signup,
        logout,
        switchDemoUser,
        updateUserStatus,
        updateUserRole,
        isAdmin: user?.role === 'admin',
        refreshUsers: fetchUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
