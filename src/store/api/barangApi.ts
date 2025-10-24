import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, apiConfig } from './baseApi';
import { type Barang } from '../../types';

export const barangApi = createApi({
    reducerPath: 'barangApi',
    baseQuery,
    tagTypes: ['Barang'],
    endpoints: (builder) => ({
        getBarang: builder.query<Barang[], void>({
            query: () => '/barang',
            providesTags: ['Barang'],
            keepUnusedDataFor: 60 * 5, // Keep data for 5 minutes
            ...apiConfig,
        }),
        getBarangById: builder.query<Barang, string>({ // Ubah ke string karena UUID
            query: (id) => `/barang/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Barang', id }],
            ...apiConfig,
        }),
        createBarang: builder.mutation<Barang, FormData>({
            query: (data) => ({
                url: '/barang',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Barang'],
        }),
        updateBarang: builder.mutation<Barang, { id: string; data: FormData }>({ // Ubah ke string
            query: ({ id, data }) => ({
                url: `/barang/${id}`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: (_result, _error, { id }) => [{ type: 'Barang', id }],
        }),
        deleteBarang: builder.mutation<void, string>({ // Ubah ke string
            query: (id) => ({
                url: `/barang/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: (_result, _error, id) => [{ type: 'Barang', id }],
        }),
    }),
});

export const {
    useGetBarangQuery,
    useGetBarangByIdQuery,
    useCreateBarangMutation,
    useUpdateBarangMutation,
    useDeleteBarangMutation
} = barangApi;