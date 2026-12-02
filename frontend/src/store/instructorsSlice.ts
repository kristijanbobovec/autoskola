import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { Instructor } from "../types/Instructor";
import { errorMessage } from "../utils/errorMessage";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

interface InstructorsState {
  items: Array<Instructor>;
  status: FetchStatus;
  error?: string;
}

const initialState: InstructorsState = { items: [], status: "idle" };

export const fetchInstructors = createAsyncThunk<
  Array<Instructor>,
  void,
  { state: RootState; rejectValue: string }
>(
  "instructors/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await ApiClient.getInstructors();
    } catch (error) {
      return rejectWithValue(errorMessage(error));
    }
  },
  // dohvati samo jednom (ili ponovno nakon greške)
  {
    condition: (_, { getState }) => {
      const { status } = getState().instructors;
      return status === "idle" || status === "failed";
    },
  },
);

const instructorsSlice = createSlice({
  name: "instructors",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInstructors.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchInstructors.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchInstructors.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default instructorsSlice.reducer;
