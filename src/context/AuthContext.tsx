import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'miga_auth_user_v1';
const USERS_DB_STORAGE_KEY = 'miga_users_db_v1';

const ADMIN_USER: User = {
  id: 'admin-1',
  name: 'Administrador Miga',
  email: 'admin@miga.com',
  role: 'admin',
};

const DEFAULT_USERS_DB: { [email: string]: { pass: string; user: User } } = {
  'admin@miga.com': { pass: 'admin123', user: ADMIN_USER },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [usersDb, setUsersDb] = useState<{ [email: string]: { pass: string; user: User } }>(() => {
    try {
      const saved = localStorage.getItem(USERS_DB_STORAGE_KEY);
      return saved ? { ...DEFAULT_USERS_DB, ...JSON.parse(saved) } : DEFAULT_USERS_DB;
    } catch {
      return DEFAULT_USERS_DB;
    }
  });

  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Error guardando sesión:', error);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_DB_STORAGE_KEY, JSON.stringify(usersDb));
    } catch (error) {
      console.error('Error guardando usuarios:', error);
    }
  }, [usersDb]);

  const login = (email: string, pass: string): boolean => {
    const record = usersDb[email.toLowerCase()];
    if (record && record.pass === pass) {
      setUser(record.user);
      setShowAuthModal(false);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, pass: string): boolean => {
    const lowerEmail = email.toLowerCase();
    if (usersDb[lowerEmail]) return false;

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email: lowerEmail,
      role: 'user',
    };

    setUsersDb((prev) => ({
      ...prev,
      [lowerEmail]: { pass, user: newUser },
    }));
    setUser(newUser);
    setShowAuthModal(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        showAuthModal,
        setShowAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuthContext debe usarse dentro de AuthProvider');
  return context;
};