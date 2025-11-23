import React, { useState, useCallback } from 'react';
import { useLoginState } from './hooks/useLoginState';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Profile from './components/Profile';
import ProfileForm from './components/ProfileForm';
import PageLayout from './layouts/PageLayout'
import { useTheme } from './theme/ThemeContext';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  const isLoggedIn = useLoginState();
  const [showRegister, setShowRegister] = useState(false);

  const toggleAuthMode = useCallback(() => {
    setShowRegister((prev) => !prev);
  }, []);

  if (!isLoggedIn) {
    return (
      <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'sans-serif' }}>
        <h2>{showRegister ? 'Регистрация' : 'Авторизация'}</h2>
        {showRegister ? <RegisterForm /> : <LoginForm />}
        <div style={{ marginTop: 16 }}>
          <button type="button" onClick={toggleAuthMode}>
            {showRegister ? 'У меня уже есть аккаунт' : 'Создать аккаунт'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      
      {/* <ProfileForm /> */}
      {/* <Profile /> */}
      
      <div className={`app ${theme}`}>
        <header>
          <button onClick={toggleTheme}>
            Сменить тему: {theme === 'light' ? 'Ночь' : 'День'}
          </button>
        </header>
        <PageLayout />
      </div>
    </div>
  );
}