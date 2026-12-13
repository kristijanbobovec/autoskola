import type { RootState } from "./store";
import { createSelector } from "@reduxjs/toolkit";
import { sortBy } from "../logic/listUtils";
import { selectCandidates } from "./candidatesSelectors";
import { selectInstructors } from "./instructorsSelectors";

const selectRawCategories = (state: RootState) => state.categories.items;

export const selectSortedCategories = createSelector(
  [selectRawCategories],
  (categories) => sortBy(categories, [(c) => c.code], "asc"),
);

export interface CategoryCounts {
  candidates: number;
  instructors: number;
}

export const selectCategoryCounts = createSelector(
  [selectRawCategories, selectCandidates, selectInstructors],
  (categories, candidates, instructors): Record<number, CategoryCounts> =>
    Object.fromEntries(
      categories.map((category) => [
        category.id,
        {
          candidates: candidates.filter((c) => c.categoryId === category.id)
            .length,
          instructors: instructors.filter((i) => i.categoryId === category.id)
            .length,
        },
      ]),
    ),
);

export const selectCategoryById = createSelector(
  [selectRawCategories, (_: RootState, id: number) => id],
  (categories, id) => categories.find((category) => category.id === id),
);

export const selectCategoryCandidates = createSelector(
  [selectCandidates, (_: RootState, id: number) => id],
  (candidates, id) =>
    sortBy(
      candidates.filter((candidate) => candidate.categoryId === id),
      [(c) => c.lastName, (c) => c.firstName],
      "asc",
    ),
);

export const selectCategoryInstructors = createSelector(
  [selectInstructors, (_: RootState, id: number) => id],
  (instructors, id) =>
    sortBy(
      instructors.filter((i) => i.categoryId === id),
      [(i) => i.lastName, (i) => i.firstName],
      "asc",
    ),
);

export interface CategoryStats {
  candidates: number;
  instructors: number;
  theoryPassed: number;
}

export const selectCategoryStats = createSelector(
  [selectCategoryCandidates, selectCategoryInstructors],
  (candidates, instructors): CategoryStats => ({
    candidates: candidates.length,
    instructors: instructors.length,
    theoryPassed: candidates.filter((c) => c.theoryPassed).length,
  }),
);
