import { configureStore } from '@reduxjs/toolkit';
import placesReducer from './placesSlice';
import favoritesReducer from './favoritesSlice';

export const store = configureStore({
  reducer: {
    places: placesReducer,
    favorites: favoritesReducer,
  },
});
