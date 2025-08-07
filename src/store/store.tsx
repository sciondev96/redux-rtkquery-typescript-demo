import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "@reduxjs/toolkit";
import filtersReducer from "./botSlice";
import { apiSlice } from "./botApiSlice";
import { ticketApiSlice } from "./ticketApiSlice";

const rootReducer = combineReducers({
  filter: filtersReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
  [ticketApiSlice.reducerPath]: ticketApiSlice.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(apiSlice.middleware)
      .concat(ticketApiSlice.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
