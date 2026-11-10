import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, getAuthToken, setAuthToken, clearAuthToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setLoading(false);
      return;
    }

    api.getMe()
      .then((res) => {
        if (res.success && res.data) {
          setUser(res.data);
        }
      })
      .catch(() => {
        clearAuthToken();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (arg1, arg2) => {
    // If called with object { token, user }
    if (arg1 && typeof arg1 === 'object' && arg1.token && arg1.user) {
      setAuthToken(arg1.token);
      setUser(arg1.user);
      return arg1.user;
    }
    // If called with (token, user)
    if (typeof arg1 === 'string' && arg2 && typeof arg2 === 'object') {
      setAuthToken(arg1);
      setUser(arg2);
      return arg2;
    }
    // Otherwise email, password
    const res = await api.login({ email: arg1, password: arg2 });
    if (res.token && res.user) {
      setAuthToken(res.token);
      setUser(res.user);
      return res.user;
    }
    throw new Error(res.message || 'Login failed');
  };

  const register = async (userData) => {
    const res = await api.register(userData);
    if (res.token && res.user) {
      setAuthToken(res.token);
      setUser(res.user);
      return res.user;
    }
    throw new Error(res.message || 'Registration failed');
  };

  const logout = () => {
    clearAuthToken();
    setUser(null);
  };

  const updateUser = (updatedData) => {
    setUser((prev) => (prev ? { ...prev, ...updatedData } : null));
  };

  const isAdmin = user && ['admin', 'super-admin', 'manager', 'editor'].includes(user.role);

  return (
    <AuthContext.Provider value={{ user, loading, login, signIn: login, register, logout, updateUser, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
