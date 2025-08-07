import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Define types for ticket data
export interface Ticket {
  id?: string;
  title: string;
  description?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Define types for API responses
export type GetTicketDetailsResponse = Ticket;

export type GetTicketsResponse = Ticket[];

// Define types for query parameters
export interface TicketDetailsParams {
  ticketId: string;
}

export const ticketApiSlice = createApi({
  reducerPath: "ticketApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001",
    credentials: "include",
  }),
  tagTypes: ["Ticket", "TicketDetails", "AllTickets"],
  endpoints: (builder) => ({
    getTicketDetails: builder.query<
      GetTicketDetailsResponse,
      TicketDetailsParams
    >({
      query: (params) => ({
        url: `/api/tickets/${params.ticketId}`,
      }),
      providesTags: ["TicketDetails"],
    }),
    getTickets: builder.query<GetTicketsResponse, void>({
      query: () => ({
        url: "/api/tickets",
      }),
      providesTags: ["AllTickets"],
    }),
  }),
});

export const { useGetTicketDetailsQuery, useGetTicketsQuery } = ticketApiSlice;
