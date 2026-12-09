import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { Category, CreateCategoryDto } from "../types/Category";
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

interface ThunkError {
  message: string;
  fields?: Record<string, string>;
}

// POST /categories; odgovor (s id-jem) dodaje se u postojeći popis
export const createCategory = createAsyncThunk<
  Category,
  { data: CreateCategoryDto; token: string | null },
  { rejectValue: ThunkError }
>("categories/create", async ({ data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.createCategory(data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// PUT /categories/:id; odgovor zamjenjuje postojeći zapis u popisu
export const updateCategory = createAsyncThunk<
  Category,
  { id: number; data: CreateCategoryDto; token: string | null },
  { rejectValue: ThunkError }
>("categories/update", async ({ id, data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.updateCategory(id, data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// DELETE /categories/:id; poslužitelj vraća 409 ako ima povezane zapise
export const deleteCategory = createAsyncThunk<
  number,
  { id: number; token: string | null },
  { rejectValue: string }
>("categories/delete", async ({ id, token }, { rejectWithValue }) => {
  try {
    await ApiClient.deleteCategory(id, token);
    return id;
  } catch (error) {
    return rejectWithValue(errorMessage(error));
  }
});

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
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      });
  },
});

export default categoriesSlice.reducer;
