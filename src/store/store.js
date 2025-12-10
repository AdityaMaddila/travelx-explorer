import { configureStore } from '@reduxjs/toolkit';
import { destinationsApi } from '../features/destinations/destinationApi';

export const store = configureStore({
  reducer: {
    [destinationsApi.reducerPath]: destinationsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(destinationsApi.middleware),
});

export default store;