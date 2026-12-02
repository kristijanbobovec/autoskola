import { configureStore } from "@reduxjs/toolkit";
import candidatesReducer from "./candidatesSlice";
import categoriesReducer from "./categoriesSlice";
import instructorsReducer from "./instructorsSlice";

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
    categories: categoriesReducer,
    instructors: instructorsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
