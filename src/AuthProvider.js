import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from './api/axiosInstance';  

export const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  login: () => {},
  logout: () => {},
  register: () => {},
});

const STORAGE_KEYS = {
  auth: 'auth.isAuthenticated',
  user: 'auth.user',
};

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.user);
      if (raw) {
        const savedUser = JSON.parse(raw);

        setUser(savedUser);
        setIsAuthenticated(true);
      }
    } catch (e) {
      console.warn('Не удалось прочитать пользователя из localStorage:', e);
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  const persist = useCallback((auth, userData) => {
    if (auth) {
      localStorage.setItem(STORAGE_KEYS.auth, '1');
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(userData));
    } 
    // else {
    //   localStorage.removeItem(STORAGE_KEYS.auth);
    //   localStorage.removeItem(STORAGE_KEYS.user);
    // }
  }, []);

  const login = useCallback((loginData) => {

    const { login, password } = loginData;
    if (login === 'admin' && password === 'admin') {
      const nextUser = { login: 'admin', name: 'Администратор' };
      setIsAuthenticated(true);
      setUser(nextUser);
      persist(true, nextUser);
      return { ok: true };
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.user);
      if (!raw) {
        return { ok: false, error: 'Пользователь не найден. Зарегистрируйтесь.' };
      }
      const savedUser = JSON.parse(raw);

      // Простейшая проверка логина/пароля
      if (savedUser.login === login && savedUser.password === password) {
        setUser(savedUser);
        setIsAuthenticated(true);
        return { ok: true };
      }
    } catch (e) {
      return { ok: false, error: 'Ошибка доступа к localStorage.' };
    }

    return { ok: false, error: 'Неверный логин или пароль.' };
  }, [persist]);

  const register = useCallback((registerData) => {

    const nextUser = { login: registerData.login, name: registerData.name, password: registerData.password || registerData.login};

    setIsAuthenticated(true);
    setUser(nextUser);
    persist(true, nextUser);
    return { ok: true };
  }, [persist]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    persist(false, null);
  }, [persist]);

  const value = useMemo(
    () => ({ isAuthenticated, user, login, logout, register}),
    [isAuthenticated, user, login, logout, register]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}