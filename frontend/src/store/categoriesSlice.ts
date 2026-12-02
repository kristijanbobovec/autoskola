import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { Category } from "../types/Category";
import { errorMessage } from "../utils/errorMessage";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

interface CategoriesState {
  items: Array<Category>;
  status: FetchStatus;
  error?: string;
}

const initialState: CategoriesState = { items: [], status: "idle" };

export const fetchCategories = createAsyncThunk<
  Array<Category>,
  void,
  { state: RootState; rejectValue: string }
>(
  "categories/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await ApiClient.getCategories();
    } catch (error) {
      return rejectWithValue(errorMessage(error));
    }
  },
  // dohvati samo jednom (ili ponovno nakon greške)
  {
    condition: (_, { getState }) => {
      const { status } = getState().categories;
      return status === "idle" || status === "failed";
    },
  },
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default categoriesSlice.reducer;
