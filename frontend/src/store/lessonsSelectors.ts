import { createSelector } from "@reduxjs/toolkit";
import type { Lesson } from "../types/Lesson";
import { paginate, sortBy, type SortValue } from "../logic/listUtils";
import { selectCandidates } from "./candidatesSelectors";
import { selectInstructors } from "./instructorsSelectors";
import type { RootState } from "./store";

const selectRawLessons = (state: RootState) => state.lessons.items;
export const selectLessonList = (state: RootState) => state.lessons.list;

// Spajanje s kandidatima i instruktorima (umjesto _embed na API-ju)
export const selectLessons = createSelector(
  [selectRawLessons, selectCandidates, selectInstructors],
  (lessons, candidates, instructors): Array<Lesson> => {
    const candidateById = new Map(candidates.map((c) => [c.id, c]));
    const instructorById = new Map(instructors.map((i) => [i.id, i]));

    return lessons.map((lesson) => ({
      ...lesson,
      candidate: candidateById.get(lesson.candidateId),
      instructor: instructorById.get(lesson.instructorId),
    }));
  },
);

// Ključevi sortiranja po polju iz lessonSortFields
const sortKeys: Record<string, Array<(l: Lesson) => SortValue>> = {
  date: [(l) => l.date, (l) => l.startTime],
  startTime: [(l) => l.startTime, (l) => l.date],
  candidateId: [
    (l) => l.candidate?.lastName,
    (l) => l.candidate?.firstName,
    (l) => l.date,
  ],
  instructorId: [
    (l) => l.instructor?.lastName,
    (l) => l.instructor?.firstName,
    (l) => l.date,
  ],
  status: [(l) => l.status ?? "scheduled", (l) => l.date],
};

export const selectFilteredLessons = createSelector(
  [selectLessons, selectLessonList],
  (lessons, { status, instructorId, dateFrom, dateTo, sort }) => {
    const filtered = lessons.filter((lesson) => {
      if (status && (lesson.status ?? "scheduled") !== status) return false;
      if (instructorId && String(lesson.instructorId) !== instructorId) {
        return false;
      }
      // datumi su GGGG-MM-DD, pa se uspoređuju kao tekst
      if (dateFrom && lesson.date < dateFrom) return false;
      if (dateTo && lesson.date > dateTo) return false;
      return true;
    });

    const keys = sortKeys[sort.field] ?? sortKeys.date;
    return sortBy(filtered, keys, sort.direction);
  },
);

export const selectLessonsPage = createSelector(
  [selectFilteredLessons, selectLessonList],
  (lessons, { page, pageSize }) => paginate(lessons, page, pageSize),
);

export const selectHasActiveFilters = createSelector(
  [selectLessonList],
  ({ status, instructorId, dateFrom, dateTo }) =>
    status !== "" || instructorId !== "" || dateFrom !== "" || dateTo !== "",
);

export const selectLessonById = createSelector(
  [selectLessons, (_: RootState, id: number) => id],
  (lessons, id) => lessons.find((lesson) => lesson.id === id),
);
