import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/auth';
import client from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // hydrate from localStorage
    const token = localStorage.getItem('token');
    const rawUser = localStorage.getItem('user');
    if (token) {
      client.defaults.headers.Authorization = `Bearer ${token}`;
    }
    if (rawUser) setUser(JSON.parse(rawUser));
    setLoading(false);
  }, []);

  const register = async (payload) => {
    const data = await authService.register(payload);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    client.defaults.headers.Authorization = `Bearer ${data.token}`;
    setUser(data.user);
    return data;
  };

  const login = async (payload) => {
    const data = await authService.login(payload);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    client.defaults.headers.Authorization = `Bearer ${data.token}`;
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete client.defaults.headers.Authorization;
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
