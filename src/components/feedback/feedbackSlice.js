import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

// GET /feedback
export const fetchFeedback = createAsyncThunk(
  'feedback/fetchFeedback',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/feedback');
      return data; // массив отзывов
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Ошибка подключения');
    }
  }
);

// POST /feedback
export const addFeedback = createAsyncThunk(
  'feedback/addFeedback',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/feedback', payload);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Ошибка добавления');
    }
  }
);

// PUT /feedback/:id
export const updateFeedback = createAsyncThunk(
  'feedback/updateFeedback',
  async ({ id, ...body }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/feedback/${id}`, body);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Ошибка обновления');
    }
  }
);

// DELETE /feedback/:id
export const deleteFeedback = createAsyncThunk(
  'feedback/deleteFeedback',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/feedback/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Ошибка удаления');
    }
  }
);

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchFeedback.pending, (state) => {
        state.status = 'загрузка';
      })
      .addCase(fetchFeedback.fulfilled, (state, action) => {
        state.status = 'успех';
        state.items = action.payload;
      })
      .addCase(fetchFeedback.rejected, (state, action) => {
        state.status = 'провал';
        state.error = action.payload;
      })
      // POST
      .addCase(addFeedback.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // PUT
      .addCase(updateFeedback.fulfilled, (state, action) => {
        const idx = state.items.findIndex((f) => f.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      // DELETE
      .addCase(deleteFeedback.fulfilled, (state, action) => {
        state.items = state.items.filter((f) => f.id !== action.payload);
      });
  },
});

export default feedbackSlice.reducer;