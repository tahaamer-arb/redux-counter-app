import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './cSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});

export default store;
