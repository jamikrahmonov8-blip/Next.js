import { IUser } from "@/types/user";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://6697657702f3150fb66d72df.mockapi.io/users",
  }),
  tagTypes: ["User"],
  endpoints: (build) => ({
    getUser: build.query<IUser, string>({
      query: () => ``,
      providesTags: ["User"],
    }),
    deleteUser: build.mutation({
      query: (id: string) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetUserQuery, useDeleteUserMutation } = userApi;
