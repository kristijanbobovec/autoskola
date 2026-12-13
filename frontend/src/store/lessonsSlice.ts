import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import * as ApiClient from "../services/ApiClient";
import type { CreateLessonDto, Lesson } from "../types/Lesson";
import type { LessonStatus, SortState } from "../types/types";
import { errorMessage } from "../logic/errorMessage";
import { deleteCandidate } from "./candidatesSlice";
import type { FetchStatus } from "./types";
import type { RootState } from "./store";

// Stanje popisa ostaje u storeu, pa se filtri zadrže pri povratku s detalja
export interface LessonListState {
  status: LessonStatus | ""; // "" = svi statusi
  instructorId: string; // "" = svi instruktori
  dateFrom: string;
  dateTo: string;
  sort: SortState;
  page: number;
  pageSize: number;
}

interface LessonsState {
  // sirovi zapisi s API-ja (GET /lessons, bez upitnih parametara)
  items: Array<Lesson>;
  status: FetchStatus;
  error?: string;
  list: LessonListState;
  // prethodni status vožnje dok traje PATCH, za povratak na staro
  pendingStatus: Record<number, LessonStatus>;
}

export const initialListState: LessonListState = {
  status: "",
  instructorId: "",
  dateFrom: "",
  dateTo: "",
  sort: { field: "date", direction: "desc" },
  page: 1,
  pageSize: 10,
};

const initialState: LessonsState = {
  items: [],
  status: "idle",
  list: initialListState,
  pendingStatus: {},
};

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

interface ThunkError {
  message: string;
  fields?: Record<string, string>;
}

// POST /lessons; odgovor (s id-jem) dodaje se u postojeći popis
export const createLesson = createAsyncThunk<
  Lesson,
  { data: CreateLessonDto; token: string | null },
  { rejectValue: ThunkError }
>("lessons/create", async ({ data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.createLesson(data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// PUT /lessons/:id; odgovor zamjenjuje postojeći zapis u popisu
export const updateLesson = createAsyncThunk<
  Lesson,
  { id: number; data: CreateLessonDto; token: string | null },
  { rejectValue: ThunkError }
>("lessons/update", async ({ id, data, token }, { rejectWithValue }) => {
  try {
    return await ApiClient.updateLesson(id, data, token);
  } catch (error) {
    return rejectWithValue({
      message: errorMessage(error),
      fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
    });
  }
});

// PATCH /lessons/:id — "Odrađeno" i "Otkaži" na popisu i detalju.
// Optimistično: novi status se vidi odmah, a ako zahtjev padne vraća se stari.
export const changeLessonStatus = createAsyncThunk<
  Lesson,
  { id: number; status: LessonStatus; token: string | null },
  { rejectValue: string }
>(
  "lessons/changeStatus",
  async ({ id, status, token }, { rejectWithValue }) => {
    try {
      return await ApiClient.patchLessonStatus(id, status, token);
    } catch (error) {
      return rejectWithValue(errorMessage(error));
    }
  },
);

export const deleteLesson = createAsyncThunk<
  number,
  { id: number; token: string | null },
  { rejectValue: string }
>("lessons/delete", async ({ id, token }, { rejectWithValue }) => {
  try {
    await ApiClient.deleteLesson(id, token);
    return id;
  } catch (error) {
    return rejectWithValue(errorMessage(error));
  }
});

function replaceLesson(state: LessonsState, lesson: Lesson) {
  const index = state.items.findIndex((l) => l.id === lesson.id);
  if (index !== -1) state.items[index] = lesson;
}

const lessonsSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {
    // svaka promjena filtra vraća na prvu stranicu
    statusChanged(state, action: PayloadAction<LessonStatus | "">) {
      state.list.status = action.payload;
      state.list.page = 1;
    },
    instructorChanged(state, action: PayloadAction<string>) {
      state.list.instructorId = action.payload;
      state.list.page = 1;
    },
    dateFromChanged(state, action: PayloadAction<string>) {
      state.list.dateFrom = action.payload;
      state.list.page = 1;
    },
    dateToChanged(state, action: PayloadAction<string>) {
      state.list.dateTo = action.payload;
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
      .addCase(createLesson.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateLesson.fulfilled, (state, action) => {
        replaceLesson(state, action.payload);
      })
      .addCase(changeLessonStatus.pending, (state, action) => {
        const { id, status } = action.meta.arg;
        const lesson = state.items.find((l) => l.id === id);
        if (!lesson) return;
        state.pendingStatus[id] = lesson.status ?? "scheduled";
        lesson.status = status;
      })
      .addCase(changeLessonStatus.fulfilled, (state, action) => {
        delete state.pendingStatus[action.payload.id];
        replaceLesson(state, action.payload);
      })
      .addCase(changeLessonStatus.rejected, (state, action) => {
        // zahtjev je pao: vrati status kakav je bio prije klika
        const { id } = action.meta.arg;
        const previous = state.pendingStatus[id];
        const lesson = state.items.find((l) => l.id === id);
        if (lesson && previous) lesson.status = previous;
        delete state.pendingStatus[id];
      })
      .addCase(deleteLesson.fulfilled, (state, action) => {
        state.items = state.items.filter((l) => l.id !== action.payload);
      })
      // backend briše vožnje zajedno s kandidatom, pa i mi
      .addCase(deleteCandidate.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (lesson) => lesson.candidateId !== action.payload,
        );
      });
  },
});

export const {
  statusChanged,
  instructorChanged,
  dateFromChanged,
  dateToChanged,
  sortToggled,
  pageChanged,
  pageSizeChanged,
  filtersCleared,
} = lessonsSlice.actions;

export default lessonsSlice.reducer;
