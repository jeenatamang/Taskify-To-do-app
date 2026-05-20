import { configureStore } from '@reduxjs/toolkit';
import blogReducer from '../Redux/blogslice'; 

export const store = configureStore({
  reducer: {
    todo: blogReducer
  }
});