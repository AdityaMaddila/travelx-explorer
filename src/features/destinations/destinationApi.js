import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const destinationsApi = createApi({
  reducerPath: 'destinationsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
  tagTypes: ['Destination'],
  endpoints: (builder) => ({
    getDestinations: builder.query({
      query: () => 'destinations',
      providesTags: ['Destination'],
    }),
    getDestinationById: builder.query({
      query: (id) => `destinations/${id}`,
      providesTags: (result, error, id) => [{ type: 'Destination', id }],
    }),
    addDestination: builder.mutation({
      query: (destination) => ({
        url: 'destinations',
        method: 'POST',
        body: destination,
      }),
      invalidatesTags: ['Destination'],
    }),
    deleteDestination: builder.mutation({
      query: (id) => ({
        url: `destinations/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Destination'],
    }),
  }),
});

export const {
  useGetDestinationsQuery,
  useGetDestinationByIdQuery,
  useAddDestinationMutation,
  useDeleteDestinationMutation,
} = destinationsApi;