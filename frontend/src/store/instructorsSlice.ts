import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { CreateInstructorDto, Instructor } from "../types/Instructor";
import type { SortState } from "../types/types";
import { errorMessage } from "../logic/errorMessage";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

// Stanje popisa ostaje u storeu, pa se filtri zadrže pri povratku s detalja
export interface InstructorListState {
  search: string;
  categoryId: string; // "" = sve kategorije
  sort: SortState;
  page: number;
  pageSize: number;
}

interface InstructorsState {
  // sirovi zapisi s API-ja (GET /instructors, bez upitnih parametara)
  items: Array<Instructor>;
  status: FetchStatus;
  error?: string;
  list: InstructorListState;
}

export const initialListState: InstructorListState = {
  search: "",
  categoryId: "",
  sort: { field: "lastName", direction: "asc" },
  page: 1,
  pageSize: 10,
};

const initialState: InstructorsState = {
  items: [],
  status: "idle",
  list: initialListState,
};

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

interface ThunkError {
  message: string;
  fields?: Record<string, string>;
}

// POST /instructors; odgovor (s id-jem) dodaje se u postojeći popis
export const createInstructor = createAsyncThunk<
  Instructor,
  { data: CreateInstructorDto; token: string | null },
  { rejectValue: ThunkError }
>("instructors/create", async ({ data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.createInstructor(data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// PUT /instructors/:id; odgovor zamjenjuje postojeći zapis u popisu
export const updateInstructor = createAsyncThunk<
  Instructor,
  { id: number; data: CreateInstructorDto; token: string | null },
  { rejectValue: ThunkError }
>("instructors/update", async ({ id, data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.updateInstructor(id, data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// DELETE /instructors/:id; poslužitelj vraća 409 ako ima kandidate ili vožnje
export const deleteInstructor = createAsyncThunk<
  number,
  { id: number; token: string | null },
  { rejectValue: string }
>("instructors/delete", async ({ id, token }, { rejectWithValue }) => {
  try {
    await ApiClient.deleteInstructor(id, token);
    return id;
  } catch (error) {
    return rejectWithValue(errorMessage(error));
  }
});

const instructorsSlice = createSlice({
  name: "instructors",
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
      })
      .addCase(createInstructor.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateInstructor.fulfilled, (state, action) => {
        const index = state.items.findIndex((i) => i.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteInstructor.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export const {
  searchChanged,
  categoryChanged,
  sortToggled,
  pageChanged,
  pageSizeChanged,
  filtersCleared,
} = instructorsSlice.actions;

export default instructorsSlice.reducer;
