import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFeedback } from '../components/feedback/feedbackSlice';
import FeedbackList from '../components/feedback/FeedbackList';

const FeedbackForm = () => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addFeedback({ message, author }));
    setMessage('');
    setAuthor('');
  };

  const STORAGE_KEYS = {
  user: 'auth.user',
};

const raw = localStorage.getItem(STORAGE_KEYS.user);
const savedUser = JSON.parse(raw);

  return (
    <form onSubmit={handleSubmit}>
      <h2>Обратная связь</h2>
      <div>
        <input
          type="text"
          placeholder="Ваше имя"
          value={savedUser.name}
          required
        />
      </div>
      <div>
        <textarea
          placeholder="Ваш отзыв"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>
      <div />
      <button type="submit" onClick={(e) => setAuthor(savedUser.name)}>Отправить</button>
      <FeedbackList />
    </form>
  );
};

export default FeedbackForm;