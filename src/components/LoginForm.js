import React, { useCallback, useState, useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../AuthProvider';

const STORAGE_KEYS = {
  remember: 'auth.remember',
  login: 'auth.login',
  password: 'auth.password',
};

export default function LoginForm() {
  const { login } = useContext(AuthContext);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { login: '', password: '', remember: false },
    mode: 'onSubmit',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const remember = localStorage.getItem(STORAGE_KEYS.remember) === '1';
    if (remember) {
      const savedLogin = localStorage.getItem(STORAGE_KEYS.login) || '';
      const savedPass = localStorage.getItem(STORAGE_KEYS.password) || '';
      setValue('login', savedLogin);
      setValue('password', savedPass);
      setValue('remember', true);
    }
  }, [setValue]);

  const saveCredentialsIfNeeded = useCallback((data) => {
    if (data.remember) {
      localStorage.setItem(STORAGE_KEYS.remember, '1');
      localStorage.setItem(STORAGE_KEYS.login, data.login);
      localStorage.setItem(STORAGE_KEYS.password, data.password);
    } else {
      localStorage.removeItem(STORAGE_KEYS.remember);
      localStorage.removeItem(STORAGE_KEYS.login);
      localStorage.removeItem(STORAGE_KEYS.password);
    }
  }, []);

  const onSubmit = useCallback(async (data) => {
    setMessage('');

    const result = await Promise.resolve(login({ login: data.login.trim(), password: data.password }));
    if (result.ok) {
      setMessage('Успешная аутентификация!');
      saveCredentialsIfNeeded(data);
    } else {
      setMessage(result.error || 'Ошибка аутентификации');
    }
  }, [login, saveCredentialsIfNeeded]);

  const onRememberChange = useCallback((e) => {
    const checked = e.target.checked;
    if (!checked) {
      localStorage.removeItem(STORAGE_KEYS.remember);
      localStorage.removeItem(STORAGE_KEYS.login);
      localStorage.removeItem(STORAGE_KEYS.password);
    }
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ marginBottom: 8 }}>
        <label>
          Логин:
          <input
            type="text"
            {...register('login', { required: 'Введите логин' })}
            placeholder="admin"
          />
        </label>
        {errors.login && <div style={{ color: '#b00020' }}>{errors.login.message}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Пароль:
          <input
            type="password"
            {...register('password', { required: 'Введите пароль' })}
            placeholder="admin"
          />
        </label>
        {errors.password && <div style={{ color: '#b00020' }}>{errors.password.message}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          <input type="checkbox" {...register('remember')} onChange={onRememberChange} />
          Запомнить меня
        </label>
      </div>

      <div style={{ marginTop: 12 }}>
        <button type="submit" disabled={isSubmitting}>Войти</button>
        <button
          type="button"
          style={{ marginLeft: 8 }}
          onClick={() => {
            setMessage('');
          }}
        >
          Очистить сообщение
        </button>
      </div>

      {message && (
        <div id="message" style={{ marginTop: 10, fontWeight: 'bold', color: message.includes('успеш') ? '#0a7f2e' : '#b00020' }}>
          {message}
        </div>
      )}
    </form>
  );
}