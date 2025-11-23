import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFeedback, deleteFeedback, updateFeedback } from './feedbackSlice';

const FeedbackList = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.feedback);

  const [editId, setEditId] = useState(null);
  const [editMessage, setEditMessage] = useState('');


  useEffect(() => {
    dispatch(fetchFeedback());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteFeedback(id));
  };

  const handleStartEdit = (item) => {
    setEditId(item.id);
    setEditMessage(item.message);
  };

  const handleSaveEdit = (id) => {
    dispatch(updateFeedback({ id, message: editMessage }));
    setEditId(null);
    setEditMessage('');
  };

  if (status === 'loading') return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>{String(error)}</p>;

  return (
    <div>
      <h2>Отзывы</h2>
      {items.map((item) => (
        <div key={item.id} style={{ border: '1px solid #ccc', margin: 8, padding: 8 }}>
          <p><b>{item.author}</b></p>

          {editId === item.id ? (
            <>
              <textarea
                value={editMessage}
                onChange={(e) => setEditMessage(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(item.id)}>Сохранить</button>
              <button onClick={() => setEditId(null)}>Отмена</button>
            </>
          ) : (
            <>
              <p>{item.message}</p>
              <button onClick={() => handleStartEdit(item)}>Редактировать</button>
            </>
          )}

          <button onClick={() => handleDelete(item.id)}>Удалить</button>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;