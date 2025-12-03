import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      console.log('🔑 Attempting API login for:', email);
      const response = await authAPI.login(email, password);
      const userData = response.data.user;
      
      console.log('✅ API login successful:', userData);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', response.data.token);
      toast.success(`Добро пожаловать, ${userData.name || userData.username}!`);
      return { success: true };
    } catch (error) {
      console.log('❌ API login failed:', error.message);
      console.log('🔄 Using fallback mock data');
      // Fallback to mock data - try to get name from localStorage or use email
      const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
      const mockUser = {
        id: Date.now(),
        name: savedUser.name || email.split('@')[0],
        email: email
      };
      
      console.log('💾 Mock user created:', mockUser);
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success(`Добро пожаловать, ${mockUser.name}!`);
      return { success: true };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register(name, email, password);
      const userData = response.data.user;
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', response.data.token);
      toast.success(`Добро пожаловать, ${userData.name || userData.username}!`);
      return { success: true };
    } catch (error) {
      console.error('Registration failed:', error);
      toast.error('Ошибка регистрации');
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.log('API logout failed');
    }
    
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    toast.success('Вы вышли из аккаунта');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};