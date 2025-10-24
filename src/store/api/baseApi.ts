import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { env } from '../../utils/env';

// Base query dengan error handling
export const baseQuery = fetchBaseQuery({
  baseUrl: env.API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    headers.set('accept', 'application/json');
    return headers;
  },
});

// Configuration untuk avoid too many requests
export const apiConfig = {
  refetchOnMountOrArgChange: true,
  refetchOnFocus: true,
  refetchOnReconnect: true,
};