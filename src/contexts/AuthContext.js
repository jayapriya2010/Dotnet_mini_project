import React, { createContext, useContext, useEffect, useState } from 'react';
import authService from '../services/authService';
import api from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('todo_auth');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Auth parse error', e);
      localStorage.removeItem('todo_auth');
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user && user.token) {
        localStorage.setItem('todo_auth', JSON.stringify(user));
      } else {
        localStorage.removeItem('todo_auth');
      }
    } catch (e) {
      console.error('Auth storage error', e);
    }
    // no explicit api.setToken needed because interceptor reads localStorage
  }, [user]);

  const login = async (username, password) => {
    const res = await authService.login({ username, password });
    // expected response shape: { token, userId, username, role }
    if (res?.token) {
      const u = { token: res.token, id: res.userId, username: res.username, role: res.role };
      setUser(u);
      return u;
    }
    throw new Error('Invalid login response');
  };

  const register = async (username, password, role) => {
    return await authService.register({ username, password, role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}