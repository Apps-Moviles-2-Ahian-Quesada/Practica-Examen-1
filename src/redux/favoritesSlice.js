import { createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MAX_FAVORITES = 5;

const initialState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites: (state, action) => {
      state.favorites = action.payload;
    },
  },
});

// Acciones async (thunks)
export const loadFavorites = () => async (dispatch) => {
  try {
    const json = await AsyncStorage.getItem('favorites');
    const favorites = json ? JSON.parse(json) : [];
    dispatch(setFavorites(favorites));
  } catch (e) {
    console.error('Error loading favorites:', e);
  }
};

export const addFavorite = (place) => async (dispatch, getState) => {
  const { favorites } = getState().favorites;
  if (favorites.length >= MAX_FAVORITES) {
    console.log('Máximo de 5 favoritos alcanzado');
    return;
  }
  if (!favorites.some(p => p.id === place.id)) {
    const newFavorites = [...favorites, place];
    dispatch(setFavorites(newFavorites));
    await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
  }
};

export const removeFavorite = (id) => async (dispatch, getState) => {
  const { favorites } = getState().favorites;
  const newFavorites = favorites.filter(p => p.id !== id);
  dispatch(setFavorites(newFavorites));
  await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
};

export const clearFavorites = () => async (dispatch) => {
  dispatch(setFavorites([]));
  await AsyncStorage.removeItem('favorites');
};

export const { setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;