import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { Lesson } from "../types/Lesson";
import { errorMessage } from "../utils/errorMessage";
import { deleteCandidate } from "./candidatesSlice";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

interface LessonsState {
  items: Array<Lesson>;
  status: FetchStatus;
  error?: string;
}

const initialState: LessonsState = { items: [], status: "idle" };

// Sve vožnje (GET /lessons); vožnje kandidata filtriraju se na klijentu
export const fetchLessons = createAsyncThunk<
  Array<Lesson>,
  void,
  { state: RootState; rejectValue: string }
>(
  "lessons/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await ApiClient.getLessons();
    } catch (error) {
      return rejectWithValue(errorMessage(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().lessons;
      return status === "idle" || status === "failed";
    },
  },
);

const lessonsSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLessons.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchLessons.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchLessons.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // backend briše vožnje zajedno s kandidatom, pa i mi
      .addCase(deleteCandidate.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (lesson) => lesson.candidateId !== action.payload,
        );
      });
  },
});

export default lessonsSlice.reducer;
