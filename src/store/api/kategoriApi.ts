import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, apiConfig } from './baseApi';
import { type Kategori } from '../../types';

export const kategoriApi = createApi({
  reducerPath: 'kategoriApi',
  baseQuery,
  tagTypes: ['Kategori'],
  endpoints: (builder) => ({
    getKategori: builder.query<Kategori[], void>({
      query: () => '/kategori',
      providesTags: ['Kategori'],
      keepUnusedDataFor: 60 * 10, // 10 minutes
      ...apiConfig,
    }),
    createKategori: builder.mutation<Kategori, { nama_kategori: string }>({
      query: (data) => ({
        url: '/kategori',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Kategori'],
    }),
    updateKategori: builder.mutation<Kategori, { id: string; data: { nama_kategori: string } }>({
      query: ({ id, data }) => ({
        url: `/kategori/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Kategori', id }],
    }),
    deleteKategori: builder.mutation<void, string>({
      query: (id) => ({
        url: `/kategori/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Kategori', id }],
    }),
  }),
});

export const {
  useGetKategoriQuery,
  useCreateKategoriMutation,
  useUpdateKategoriMutation,
  useDeleteKategoriMutation,
} = kategoriApi;