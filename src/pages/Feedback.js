import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Feedback() {
  const [reviews, setReviews] = useState([]);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { author: '', text: '' },
  });

  const onSubmit = useCallback(async (data) => {
    const newReview = { id: Date.now(), author: data.author.trim() || 'Аноним', text: data.text.trim() };
    // Имитация асинхронной операции
    await new Promise((r) => setTimeout(r, 200));
    setReviews((prev) => [newReview, ...prev]);
    reset();
  }, [reset]);

  const hasReviews = useMemo(() => reviews.length > 0, [reviews]);

  return (
    <div>
      <h3>Обратная связь</h3>
      <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 8 }}>
          <label>
            Имя:
            <input type="text" {...register('author')} placeholder="Ваше имя" />
          </label>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Отзыв:
            <textarea
              rows={3}
              {...register('text', { required: 'Введите отзыв', minLength: { value: 5, message: 'Минимум 5 символов' } })}
              placeholder="Ваш отзыв"
            />
          </label>
          {errors.text && <div style={{ color: '#b00020' }}>{errors.text.message}</div>}
        </div>

        <button type="submit" disabled={isSubmitting}>Отправить отзыв</button>
      </form>

      <div>
        <h4>Список отзывов</h4>
        {!hasReviews && <div>Пока нет отзывов.</div>}
        {hasReviews && (
          <ul style={{ listStyle: 'disc', paddingLeft: 20 }}>
            {reviews.map((r) => (
              <li key={r.id}>
                <strong>{r.author}:</strong> {r.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}