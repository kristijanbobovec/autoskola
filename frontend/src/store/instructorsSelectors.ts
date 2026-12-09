import { createSelector } from "@reduxjs/toolkit";
import type { Instructor } from "../types/Instructor";
import {
  normalizeText,
  paginate,
  sortBy,
  type SortValue,
} from "../utils/listUtils";
import { selectCandidates } from "./candidatesSelectors";
import type { RootState } from "./store";

const selectRawInstructors = (state: RootState) => state.instructors.items;
const selectCategories = (state: RootState) => state.categories.items;
const selectLessons = (state: RootState) => state.lessons.items;
export const selectInstructorList = (state: RootState) =>
  state.instructors.list;

// Spajanje s kategorijama (umjesto _embed na API-ju)
export const selectInstructors = createSelector(
  [selectRawInstructors, selectCategories],
  (instructors, categories): Array<Instructor> => {
    const categoryById = new Map(categories.map((c) => [c.id, c]));

    return instructors.map((instructor) => ({
      ...instructor,
      category: categoryById.get(instructor.categoryId),
    }));
  },
);

// Ključevi sortiranja po polju iz instructorSortFields
const sortKeys: Record<string, Array<(i: Instructor) => SortValue>> = {
  lastName: [(i) => i.lastName, (i) => i.firstName],
  categoryId: [(i) => i.category?.code, (i) => i.lastName],
  email: [(i) => i.email],
  phone: [(i) => i.phone, (i) => i.lastName],
};

export const selectFilteredInstructors = createSelector(
  [selectInstructors, selectInstructorList],
  (instructors, { search, categoryId, sort }) => {
    const query = normalizeText(search);

    const filtered = instructors.filter((instructor) => {
      if (categoryId && String(instructor.categoryId) !== categoryId) {
        return false;
      }

      if (query) {
        const haystack = normalizeText(
          `${instructor.firstName} ${instructor.lastName} ${instructor.lastName} ${instructor.firstName} ${instructor.email}`,
        );
        // svaka riječ upita mora se pojaviti ("ana hor" nalazi Ana Horvat)
        return query.split(/\s+/).every((word) => haystack.includes(word));
      }
      return true;
    });

    const keys = sortKeys[sort.field] ?? sortKeys.lastName;
    return sortBy(filtered, keys, sort.direction);
  },
);

export const selectInstructorsPage = createSelector(
  [selectFilteredInstructors, selectInstructorList],
  (instructors, { page, pageSize }) => paginate(instructors, page, pageSize),
);

export const selectHasActiveFilters = createSelector(
  [selectInstructorList],
  ({ search, categoryId }) => search.trim() !== "" || categoryId !== "",
);

export const selectInstructorById = createSelector(
  [selectInstructors, (_: RootState, id: number) => id],
  (instructors, id) => instructors.find((instructor) => instructor.id === id),
);

// Kandidati dodijeljeni instruktoru, po prezimenu
export const selectInstructorCandidates = createSelector(
  [selectCandidates, (_: RootState, id: number) => id],
  (candidates, id) =>
    sortBy(
      candidates.filter((candidate) => candidate.instructorId === id),
      [(c) => c.lastName, (c) => c.firstName],
      "asc",
    ),
);

// Vožnje instruktora s kandidatom i instruktorom, najnovije prve
export const selectInstructorLessons = createSelector(
  [
    selectLessons,
    selectCandidates,
    selectInstructors,
    (_: RootState, id: number) => id,
  ],
  (lessons, candidates, instructors, id) => {
    const candidateById = new Map(candidates.map((c) => [c.id, c]));
    const instructor = instructors.find((i) => i.id === id);
    const own = lessons
      .filter((lesson) => lesson.instructorId === id)
      .map((lesson) => ({
        ...lesson,
        candidate: candidateById.get(lesson.candidateId),
        instructor,
      }));
    return sortBy(own, [(l) => l.date, (l) => l.startTime], "desc");
  },
);

export interface InstructorStats {
  candidates: number;
  scheduled: number;
  completed: number;
}

// Brojevi za karticu "Pregled" na detalju instruktora
export const selectInstructorStats = createSelector(
  [selectInstructorCandidates, selectInstructorLessons],
  (candidates, lessons): InstructorStats => ({
    candidates: candidates.length,
    scheduled: lessons.filter((l) => (l.status ?? "scheduled") === "scheduled")
      .length,
    completed: lessons.filter((l) => l.status === "completed").length,
  }),
);
