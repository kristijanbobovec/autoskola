import type {SortState, TheoryFilter} from "../types/types.ts";
import type {FetchStatus} from "./types.ts";
import type {Candidate, CreateCandidateDto} from "../types/Candidate.ts";
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "./store.ts";
import * as ApiClient from "../services/ApiClient.ts"
import {errorMessage} from "../logic/errorMessage.ts";

export interface CandidateListState {
    search: string;
    categoryId: string;
    theory: TheoryFilter;
    sort: SortState;
    page: number;
    pageSize: number;
}

interface CandidatesState {
    items: Array<Candidate>;
    status: FetchStatus;
    error?: string;
    list: CandidateListState;
}

export const initialListState: CandidateListState = {
    search: "",
    categoryId: "",
    theory: "all",
    sort: { field: "candidateNumber", direction: "asc"},
    page: 1,
    pageSize: 10
}

const initialState: CandidatesState = {
    items: [],
    status: "idle",
    list: initialListState,
}

export const fetchCandidates = createAsyncThunk<Array<Candidate>, void, { state: RootState; rejectValue: string}>(
    "candidates/fetch",
    async (_, { rejectWithValue }) => {
        try {
            return await ApiClient.getCandidates()
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    },
    {
        condition: (_, {getState}) => {
            const { status } = getState().candidates;
            return status === "idle" || status === "failed";
        }
    }
)

interface ThunkError {
    message: string;
    fields?: Record<string, string>
}

export const createCandidate = createAsyncThunk<Candidate, {data: CreateCandidateDto, token: string | null}, { rejectValue: ThunkError }>(
    "candidates/create",
    async ({ data, token }, {rejectWithValue}) => {
        try {
            return await ApiClient.createCandidate(data, token);
        } catch (error) {
            return rejectWithValue({
                message: errorMessage(error),
                fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
            });
        }
    }
)

export const updateCandidate = createAsyncThunk<Candidate, {id: number, data: CreateCandidateDto, token: string | null}, {rejectValue: ThunkError}>(
    "candidates/update",
    async ({id, data, token}, {rejectWithValue}) => {
        try {
            return await ApiClient.updateCandidate(id, data, token);
        } catch (error) {
            return rejectWithValue({
                message: errorMessage(error),
                fields: error instanceof ApiClient.ApiError ? error.fields : undefined,
            })
        }
    }
)

export const deleteCandidate = createAsyncThunk<number, {id: number, token: string | null}, { rejectValue: string }>(
    "candidates/delete",
    async ({id, token}, {rejectWithValue})=> {
        try {
            await ApiClient.deleteCandidate(id, token);
            return id;
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
)

const candidatesSlice = createSlice({
    name: "candidates",
    initialState,
    reducers: {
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

        sortToggled(state, action: PayloadAction<string>) {
            const { sort } = state.list;
            state.list.sort = sort.field === action.payload ?
                {
                    field: sort.field,
                    direction: sort.direction === "asc" ? "desc" : "asc",
                } : {
                    field: action.payload, direction: "asc",
                };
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
        filtersCleared(state) {
          state.list = {...initialListState, sort: state.list.sort, pageSize: state.list.pageSize};
        }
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
            })
            .addCase(createCandidate.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updateCandidate.fulfilled, (state, action) => {
                const index = state.items.findIndex((c) => c.id === action.payload.id);
                if (index !== -1) state.items[index] = action.payload;
            })
            .addCase(deleteCandidate.fulfilled, (state, action) => {
                state.items = state.items.filter((c) => c.id !== action.payload);
            });
    }
})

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