import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';
import { type Pembayaran } from '../../types';

export const pembayaranApi = createApi({
    reducerPath: 'pembayaranApi',
    baseQuery,
    tagTypes: ['Pembayaran', 'Barang'], // TAMBAH 'Barang' di sini
    endpoints: (builder) => ({
        getPembayaran: builder.query<Pembayaran[], void>({
            query: () => '/pembayaran',
            providesTags: ['Pembayaran'],
        }),
        createPembayaran: builder.mutation<Pembayaran, any>({
            query: (data) => ({
                url: '/pembayaran',
                method: 'POST',
                body: data,
            }),
            // INVALIDATE BARANG CACHE SETELAH TRANSAKSI
            invalidatesTags: ['Pembayaran', 'Barang'],
        }),
        deletePembayaran: builder.mutation<void, string>({
            query: (id) => ({
                url: `/pembayaran/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Pembayaran'],
        }),
    }),
});

export const {
    useGetPembayaranQuery,
    useCreatePembayaranMutation,
    useDeletePembayaranMutation,
} = pembayaranApi;