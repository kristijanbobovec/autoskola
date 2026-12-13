import type {RootState} from "./store.ts";
import {createSelector} from "@reduxjs/toolkit";
import type {Candidate} from "../types/Candidate.ts";
import {normalizeText, paginate, sortBy, type SortValue} from "../logic/listUtils.ts";

const selectRawCandidates = (state: RootState) => state.candidates.items;
const selectCategories = (state: RootState) => state.categories.items;
const selectInstructors = (state: RootState) => state.instructors.items;

export const selectCandidateList = (state: RootState) => state.candidates.list;

export const selectCandidates = createSelector(
    [selectRawCandidates, selectCategories, selectInstructors],
    (candidates, categories, instructors): Array<Candidate> => {
        const categoryById = new Map(categories.map((c) => [c.id, c]));
        const instructorById = new Map(instructors.map(i => [i.id, i]));

        return candidates.map((candidate) => ({
            ...candidate,
            category: categoryById.get(candidate.categoryId),
            instructor: candidate.instructorId !== undefined ? instructorById.get(candidate.instructorId) : undefined,
        }))
    }
)

const sortKeys: Record<string, Array<(c: Candidate) => SortValue>> = {
    candidateNumber: [(c) => c.candidateNumber],
    lastName: [(c) => c.lastName, (c) => c.firstName],
    categoryId: [(c) => c.category?.code, (c) => c.lastName],
    instructorId: [
        (c) => c.instructor?.lastName,
        (c) => c.instructor?.firstName,
        (c) => c.lastName,
    ],
    enrolledAt: [(c) => c.enrolledAt, (c) => c.lastName],
    theoryPassed: [(c) => c.theoryPassed, (c) => c.lastName],
}

export const selectFilteredCandidates = createSelector(
    [selectCandidates, selectCandidateList],
        (candidates, {search, categoryId, theory, sort}) => {
            const query = normalizeText(search);

            const filtered = candidates.filter(candidate => {
                if (categoryId && String(candidate.categoryId) !== categoryId) {
                    return false;
                }
                if (theory === "passed" && !candidate.theoryPassed) return false;
                if (theory === "notPassed" && candidate.theoryPassed) return false;

                if (query) {
                    const haystack = normalizeText(
                        `${candidate.firstName} ${candidate.lastName} ${candidate.lastName} ${candidate.firstName} ${candidate.candidateNumber}`,
                    );
                    // svaka riječ upita mora se pojaviti ("ana hor" nalazi Ana Horvat)
                    return query.split(/\s+/).every((word) => haystack.includes(word));
                }
                return true;
            })

            const keys = sortKeys[sort.field] ?? sortKeys.candidateNumber;
            return sortBy(filtered, keys, sort.direction)
        }
)

export const selectCandidatesPage = createSelector(
    [selectFilteredCandidates, selectCandidateList],
    (candidates, {page, pageSize }) => paginate(candidates, page ,pageSize)
)

export const selectHasActiveFilters = createSelector(
    [selectCandidateList],
    ({search, categoryId, theory }) => search.trim() !== "" || categoryId !== "" || theory !== "all",
)

const selectLessons = (state: RootState) => state.lessons.items;

export const selectCandidateById = createSelector(
    [selectCandidates, (_: RootState, id: number)=> id],
    (candidates, id) => candidates.find((candidate) => candidate.id === id),
)

export const selectCandidateLessons = createSelector(
    [selectLessons, selectInstructors, (_: RootState, id: number)=> id],
    (lessons, instructors, id) => {
        const instructorById = new Map(instructors.map((i) => [i.id, i]));
        const own = lessons
            .filter((lesson) => lesson.candidateId === id)
            .map((lesson) => ({
                ...lesson,
                instructor: instructorById.get(lesson.instructorId),
            }));
        return sortBy(own, [(l) => l.date, (l) => l.startTime], "desc");
    }
)