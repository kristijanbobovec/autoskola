import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { Candidate } from "../types/Candidate";
import type { SortState, TheoryFilter } from "../types/types";
import { errorMessage } from "../utils/errorMessage";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

// Stanje popisa ostaje u storeu, pa se filtri zadrže pri povratku s detalja
export interface CandidateListState {
  search: string;
  categoryId: string; // "" = sve kategorije
  theory: TheoryFilter;
  sort: SortState;
  page: number;
  pageSize: number;
}

interface CandidatesState {
  // sirovi zapisi s API-ja (GET /candidates, bez upitnih parametara)
  items: Array<Candidate>;
  status: FetchStatus;
  error?: string;
  list: CandidateListState;
}

export const initialListState: CandidateListState = {
  search: "",
  categoryId: "",
  theory: "all",
  sort: { field: "candidateNumber", direction: "asc" },
  page: 1,
  pageSize: 10,
};

const initialState: CandidatesState = {
  items: [],
  status: "idle",
  list: initialListState,
};

export const fetchCandidates = createAsyncThunk<
  Array<Candidate>,
  void,
  { state: RootState; rejectValue: string }
>(
  "candidates/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await ApiClient.getCandidates();
    } catch (error) {
      return rejectWithValue(errorMessage(error));
    }
  },
  {
    condition: (_, { getState }) => getState().candidates.status !== "loading",
  },
);

const candidatesSlice = createSlice({
  name: "candidates",
  initialState,
  reducers: {
    // svaka promjena filtra vraća na prvu stranicu
    searchChanged(state, action: PayloadAction<string>) {
      state.list.search = action.payload;
      state.list.page = 1;
    },
    categoryChanged(state, action: PayloadAction<string>) {
      state.list.categoryId = action.payload;
      state.list.page = 1;
    },
    theoryChanged(state, action: PayloadAction<TheoryFilter>) {
      state.list.theory = action.payload;
      state.list.page = 1;
    },
    // klik na zaglavlje: isti stupac mijenja smjer, novi kreće uzlazno
    sortToggled(state, action: PayloadAction<string>) {
      const { sort } = state.list;
      state.list.sort =
        sort.field === action.payload
          ? {
              field: sort.field,
              direction: sort.direction === "asc" ? "desc" : "asc",
            }
          : { field: action.payload, direction: "asc" };
      state.list.page = 1;
    },
    sortFieldChanged(state, action: PayloadAction<string>) {
      state.list.sort.field = action.payload;
      state.list.page = 1;
    },
    sortDirectionToggled(state) {
      state.list.sort.direction =
        state.list.sort.direction === "asc" ? "desc" : "asc";
      state.list.page = 1;
    },
    pageChanged(state, action: PayloadAction<number>) {
      state.list.page = action.payload;
    },
    pageSizeChanged(state, action: PayloadAction<number>) {
      state.list.pageSize = action.payload;
      state.list.page = 1;
    },
    // briše filtre, a sortiranje i veličina stranice ostaju
    filtersCleared(state) {
      state.list = {
        ...initialListState,
        sort: state.list.sort,
        pageSize: state.list.pageSize,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCandidates.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchCandidates.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCandidates.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const {
  searchChanged,
  categoryChanged,
  theoryChanged,
  sortToggled,
  sortFieldChanged,
  sortDirectionToggled,
  pageChanged,
  pageSizeChanged,
  filtersCleared,
} = candidatesSlice.actions;

export default candidatesSlice.reducer;
