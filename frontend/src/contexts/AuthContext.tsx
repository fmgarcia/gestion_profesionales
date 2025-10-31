import React, { useState, useEffect, ReactNode } from 'react';
import { apiClient } from '../services/api';
import api from '../services/api';
import { AuthContext, User } from './AuthContextDefinition';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un token guardado al cargar
    const checkAuth = async () => {
      if (apiClient.isAuthenticated()) {
        try {
          // Aquí podrías hacer una petición para obtener los datos del usuario
          // Por ahora, simplemente verificamos que hay token
          setLoading(false);
        } catch (error) {
          apiClient.clearTokens();
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (identifier: string, password: string) => {
    const response = await api.post('/auth/login', { identifier, password });
    const { user: userData, accessToken, refreshToken } = response.data.data;
    
    apiClient.setTokens(accessToken, refreshToken);
    setUser(userData);
  };

  const register = async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    const { user: userData, accessToken, refreshToken } = response.data.data;
    
    apiClient.setTokens(accessToken, refreshToken);
    setUser(userData);
  };

  const logout = () => {
    apiClient.clearTokens();
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user || apiClient.isAuthenticated(),
    isAdmin: user?.roleCode === 'admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
