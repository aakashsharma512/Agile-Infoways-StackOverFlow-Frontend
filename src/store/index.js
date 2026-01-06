import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import questionReducer from './slices/questionSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    questions: questionReducer,
  },
});

export default store;

