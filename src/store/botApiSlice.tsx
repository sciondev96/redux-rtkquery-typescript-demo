import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define types for bot data
export interface Bot {
  name: string;
  description?: string;
  botType?: string;
}

// Define types for API responses
export type GetBotsResponse = Bot[];

export interface AddBotResponse {
  bot: Bot;
}

// Define types for filters
export interface BotFilters {
  name?: string;
  description?: string;
  botType?: string;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001",
    credentials: "include",
  }),
  tagTypes: ["Bot"],
  endpoints: (builder) => ({
    // Get bots with optional filtering
    getBots: builder.query<GetBotsResponse, BotFilters>({
      query: (filters = {}) => ({
        url: "/api/bots",
        params: {
          filter: JSON.stringify(filters),
        },
      }),
      providesTags: ["Bot"],
    }),

    // Add new bot
    addBot: builder.mutation<AddBotResponse, Bot>({
      query: (bot) => ({
        url: "/api/bots",
        method: "POST",
        body: bot,
      }),
      invalidatesTags: ["Bot"],
    }),
  }),
});

export const { useGetBotsQuery, useAddBotMutation } = apiSlice;
