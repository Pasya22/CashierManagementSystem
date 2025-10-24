import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, apiConfig } from './baseApi';
import { type Diskon } from '../../types';

export const diskonApi = createApi({
  reducerPath: 'diskonApi',
  baseQuery,
  tagTypes: ['Diskon'],
  endpoints: (builder) => ({
    getDiskon: builder.query<Diskon[], void>({
      query: () => '/diskon',
      providesTags: ['Diskon'],
      keepUnusedDataFor: 60 * 5,
      ...apiConfig,
    }),
    createDiskon: builder.mutation<Diskon, { id_barang: string; diskon: number }>({
      query: (data) => ({
        url: '/diskon',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Diskon'],
    }),
    updateDiskon: builder.mutation<Diskon, { id: string; data: { id_barang: string; diskon: number } }>({
      query: ({ id, data }) => ({
        url: `/diskon/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Diskon', id }],
    }),
    deleteDiskon: builder.mutation<void, string>({
      query: (id) => ({
        url: `/diskon/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Diskon', id }],
    }),
  }),
});

export const {
  useGetDiskonQuery,
  useCreateDiskonMutation,
  useUpdateDiskonMutation,
  useDeleteDiskonMutation,
} = diskonApi;