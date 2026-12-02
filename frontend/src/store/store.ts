import { configureStore } from "@reduxjs/toolkit";
import candidatesReducer from "./candidatesSlice";
import categoriesReducer from "./categoriesSlice";
import instructorsReducer from "./instructorsSlice";
import lessonsReducer from "./lessonsSlice";

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
    categories: categoriesReducer,
    instructors: instructorsReducer,
    lessons: lessonsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
