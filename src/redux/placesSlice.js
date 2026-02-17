import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  places: [],
  loading: false,
  error: null,
  searchQuery: '',
  selectedLocations: ['Barcelona'],
  availableLocations: ['Barcelona', 'Amsterdam', 'Paris', 'Madrid', 'Berlin', 'Rome', 'London', 'Venice'],
};

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setPlaces: (state, action) => {
      state.places = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedLocations: (state, action) => {
      state.selectedLocations = action.payload;
    },
  },
});

export const { setPlaces, setLoading, setError, setSearchQuery, setSelectedLocations } = placesSlice.actions;
export default placesSlice.reducer;