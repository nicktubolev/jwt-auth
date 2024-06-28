import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { AuthResponse } from "../types/auth.types";
import { IUser } from "../types/user.types";

export const API_URL = "http://localhost:3005";

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers) => {
    headers.set("authorization", `Bearer ${localStorage.getItem("token")}`);
    return headers;
  },
  credentials: "include",
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // try to get a new token
    const refreshResult = await baseQuery("/refresh", api, extraOptions);
    if (refreshResult.data) {
      // store the new token
      const refreshData = refreshResult.data as AuthResponse; // typescript can't read type i described at checkAuth
      localStorage.setItem("token", refreshData.accessToken);
      // retry the initial query
      result = await baseQuery(args, api, extraOptions);
    } else {
      //logout if refresh token was not get
      await baseQuery(
        {
          url: "logout",
          method: "POST",
        },
        api,
        extraOptions
      );
    }
  }
  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, Pick<IUser, "email" | "password">>({
      query: ({ email, password }) => ({
        url: "/login",
        method: "POST",
        body: { email, password },
      }),
    }),
    register: builder.mutation<AuthResponse, Pick<IUser, "email" | "password">>(
      {
        query: ({ email, password }) => ({
          url: "/registration",
          method: "POST",
          body: { email, password },
        }),
      }
    ),
    logout: builder.mutation<number, undefined>({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
    }),
    checkAuth: builder.query<AuthResponse, undefined>({
      query: () => "/refresh",
    }),
    getUsers: builder.query<IUser[], undefined>({
      query: () => "/user",
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useCheckAuthQuery,
  useLogoutMutation,
  useGetUsersQuery,
} = api;
