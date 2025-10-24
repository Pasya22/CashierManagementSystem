import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './api/authApi';
import { barangApi } from './api/barangApi';
import { kategoriApi } from './api/kategoriApi';
import { diskonApi } from './api/diskonApi';
import { pembayaranApi } from './api/pembayaranApi';
import { userApi } from './api/userApi';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    [authApi.reducerPath]: authApi.reducer,
    [barangApi.reducerPath]: barangApi.reducer,
    [kategoriApi.reducerPath]: kategoriApi.reducer,
    [diskonApi.reducerPath]: diskonApi.reducer,
    [pembayaranApi.reducerPath]: pembayaranApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(
      authApi.middleware,
      barangApi.middleware,
      kategoriApi.middleware,
      diskonApi.middleware,
      pembayaranApi.middleware,
      userApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;