import React, { useCallback, useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../AuthProvider';

export default function RegisterForm() {
  const { register: registerUser } = useContext(AuthContext);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { login: '', name: '', password: '', confirm: '' },
    mode: 'onSubmit',
  });
  const [message, setMessage] = useState('');

  const onSubmit = useCallback(async (data) => {
    setMessage('');
    if (data.password !== data.confirm) {
      setMessage('Пароли не совпадают.');
      return;
    }
    const result = await Promise.resolve(registerUser({ login: data.login.trim(), name: data.name.trim(), password: data.password }));
    if (result.ok) {
      setMessage('Регистрация успешна! Вы авторизованы.');
    } else {
      setMessage(result.error || 'Ошибка регистрации');
    }
  }, [registerUser]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ marginBottom: 8 }}>
        <label>
          Логин:
          <input
            type="text"
            {...register('login', { required: 'Введите логин', minLength: { value: 3, message: 'Минимум 3 символа' } })}
          />
        </label>
        {errors.login && <div style={{ color: '#b00020' }}>{errors.login.message}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Имя:
          <input
            type="text"
            {...register('name', { required: 'Введите имя' })}
          />
        </label>
        {errors.name && <div style={{ color: '#b00020' }}>{errors.name.message}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Пароль:
          <input
            type="password"
            {...register('password', { required: 'Введите пароль', minLength: { value: 4, message: 'Минимум 4 символа' } })}
          />
        </label>
        {errors.password && <div style={{ color: '#b00020' }}>{errors.password.message}</div>}
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Подтверждение пароля:
          <input
            type="password"
            {...register('confirm', { required: 'Подтвердите пароль' })}
          />
        </label>
        {errors.confirm && <div style={{ color: '#b00020' }}>{errors.confirm.message}</div>}
      </div>

      <div style={{ marginTop: 12 }}>
        <button type="submit" disabled={isSubmitting}>Зарегистрироваться</button>
      </div>

      {message && (
        <div style={{ marginTop: 10, fontWeight: 'bold', color: message.includes('успеш') ? '#0a7f2e' : '#b00020' }}>
          {message}
        </div>
      )}
    </form>
  );
}