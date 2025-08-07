import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the state interface
export interface BotFiltersState {
  name: string;
  description: string;
  botType: string;
}

// Define action payload types
export interface SetFiltersPayload {
  name?: string;
  description?: string;
  botType?: string;
}

export interface SetFilterPayload {
  field: keyof BotFiltersState;
  value: string;
}

const initialState: BotFiltersState = {
  name: "",
  description: "",
  botType: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<SetFiltersPayload>) => {
      return { ...state, ...action.payload };
    },
    clearFilters: (state) => {
      return initialState;
    },
    setFilter: (state, action: PayloadAction<SetFilterPayload>) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
  },
});

export const { setFilters, clearFilters, setFilter } = filtersSlice.actions;
export default filtersSlice.reducer;
