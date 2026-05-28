'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'client' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: any) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Verificar si hay un usuario guardado en localStorage o cookies
    // Por ahora simulamos que no hay usuario
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // TODO: Implementar lógica de login con backend
    console.log('Login:', { email, password });
    
    // Simulación de login exitoso
    const mockUser: User = {
      id: '1',
      email,
      name: 'Usuario Demo',
      role: 'client'
    };
    
    setUser(mockUser);
  };

  const logout = () => {
    // TODO: Limpiar tokens, cookies, etc.
    setUser(null);
  };

  const register = async (userData: any) => {
    // TODO: Implementar lógica de registro con backend
    console.log('Register:', userData);
    
    // Simulación de registro exitoso
    const mockUser: User = {
      id: '1',
      email: userData.email,
      name: userData.name,
      role: 'client'
    };
    
    setUser(mockUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
} 