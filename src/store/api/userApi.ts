import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, apiConfig } from './baseApi';
import { type User } from '../../types';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery,
  tagTypes: ['User'],
  endpoints: (builder) => ({
    getProfile: builder.query<User, string>({
      query: (id) => `/user/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'User', id }],
      ...apiConfig,
    }),
    updateProfile: builder.mutation<User, { id: string; data: Partial<User> }>({
      query: ({ id, data }) => ({
        url: `/user/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'User', id }],
    }),
    updatePhoto: builder.mutation<User, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/user/${id}/photo`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'User', id }],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdatePhotoMutation,
} = userApi;