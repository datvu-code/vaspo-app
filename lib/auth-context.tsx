'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import type { User, UserRole } from './types';
import { MOCK_USERS } from './mock-data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  loginWithGoogle: () => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string, role: UserRole): boolean => {
    const found = MOCK_USERS.find((u) => u.email === email && u.role === role);
    if (found) {
      setUser(found);
      return true;
    }
    // Demo: allow any credentials for demo purposes
    const demoUser: User = {
      id: `demo-${role}`,
      name: role === 'owner' ? 'Trần Thị Bình' : 'Nguyễn Văn An',
      email,
      phone: role === 'owner' ? '0909876543' : '0901234567',
      role,
    };
    setUser(demoUser);
    return true;
  };

  const loginWithGoogle = () => {
    const playerUser = MOCK_USERS.find((u) => u.role === 'player');
    setUser(playerUser ?? {
      id: 'player-google',
      name: 'Người Chơi Google',
      email: 'player@gmail.com',
      phone: '0901234567',
      role: 'player',
    });
  };

  const logout = () => setUser(null);

  const switchRole = (role: UserRole) => {
    if (user) setUser({ ...user, role });
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
