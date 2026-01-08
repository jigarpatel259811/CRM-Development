import React, { createContext, useState, useContext, useEffect } from 'react';
import { mockUsers } from '../mock';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('crm_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - in real app, this would call backend API
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password) {
      const userData = { ...foundUser, token: 'mock-jwt-token' };
      setUser(userData);
      localStorage.setItem('crm_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = async (name, email, password, role) => {
    // Mock register
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      role: role || 'Sales Rep',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      token: 'mock-jwt-token'
    };
    setUser(newUser);
    localStorage.setItem('crm_user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crm_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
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
