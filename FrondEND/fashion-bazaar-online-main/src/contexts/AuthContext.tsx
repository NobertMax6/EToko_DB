import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { toast } from 'sonner';
import { apiFetch } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginAsAdmin: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type LoginResponse = {
  token?: string;
  user: { id: string; email: string; name: string; role: 'user' | 'admin' };
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await apiFetch<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (!res.token) throw new Error('Token tidak ditemukan dari server');
      setToken(res.token);
      const newUser: User = {
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      toast.success(`Selamat datang kembali, ${newUser.name}!`);
      return true;
    } catch (e: any) {
      toast.error(e?.message || 'Email atau password salah!');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsAdmin = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await apiFetch<LoginResponse>('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      const newUser: User = {
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      setToken(null); // admin tidak pakai token cart
      setUser(newUser);
      toast.success(`Selamat datang, Admin ${newUser.name}!`);
      return true;
    } catch (e: any) {
      toast.error(e?.message || 'Kredensial admin tidak valid!');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await apiFetch<LoginResponse>('/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name }),
      });

      if (!res.token) throw new Error('Token tidak ditemukan dari server');
      setToken(res.token);
      const newUser: User = {
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      toast.success('Registrasi berhasil! Selamat datang!');
      return true;
    } catch (e: any) {
      toast.error(e?.message || 'Registrasi gagal');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    toast.success('Berhasil keluar');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      loginAsAdmin,
      register,
      logout,
      isAdmin,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
