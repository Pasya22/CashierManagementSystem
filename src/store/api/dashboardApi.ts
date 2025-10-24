import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

export interface ChartData {
  tanggal?: string;
  nama_kategori?: string;
  nama_barang?: string;
  total_penjualan?: number;
  jumlah_transaksi?: number;
  total_terjual?: number;
  total_pendapatan?: number;
}

export interface DashboardStats {
  total_barang: number;
  penjualan_hari_ini: number;
  total_transaksi: number;
  stok_menipis: number;
}

export interface DashboardData {
  stats: DashboardStats;
  charts: {
    penjualan_7_hari: ChartData[];
    kategori_terlaris: ChartData[];
    barang_terlaris_hari_ini: ChartData[];
  };
}

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery,
  tagTypes: ['Dashboard'],
  endpoints: (builder) => ({
    getDashboardStats: builder.query<DashboardData, void>({
      query: () => '/dashboard/stats',
      providesTags: ['Dashboard'],
      // Refresh setiap 30 detik untuk realtime
     }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;