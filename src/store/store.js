import { configureStore } from '@reduxjs/toolkit';
import feedbackReducer from '../components/feedback/feedbackSlice';

export const store = configureStore({
  reducer: {
    feedback: feedbackReducer,
  },
});