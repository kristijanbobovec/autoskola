import {useAppDispatch, useAppSelector} from "../store/hooks.ts";
import type {FetchStatus} from "../store/types.ts";
import {useCallback, useEffect} from "react";
import {fetchCandidates} from "../store/candidatesSlice.ts";
import {fetchCategories} from "../store/categoriesSlice.ts";
import {fetchInstructors} from "../store/instructorsSlice.ts";
import {fetchLessons} from "../store/lessonsSlice.ts";

interface Options {
    withLessons?: boolean;
}

export function useCandidatesData({withLessons = false }: Options = {}) {
    const dispatch = useAppDispatch();

    const candidatesStatus = useAppSelector(state => state.candidates.status);
    const categoriesStatus = useAppSelector(state => state.categories.status);
    const instructorsStatus = useAppSelector(state => state.instructors.status);
    const lessonsStatus = useAppSelector((state) => state.lessons.status);

    const statuses: Array<FetchStatus> = [
        candidatesStatus,
        categoriesStatus,
        instructorsStatus,
        withLessons ? lessonsStatus : "succeeded",
    ]

    const error = useAppSelector(
        (state) =>
            state.candidates.error ??
            state.categories.error ??
            state.instructors.error ??
            (withLessons ? state.lessons.error : undefined),
    );

    const load = useCallback(() => {
        dispatch(fetchCandidates());
        dispatch(fetchCategories());
        dispatch(fetchInstructors());
        if (withLessons) dispatch(fetchLessons());
    }, [dispatch, withLessons]);

    useEffect(() => {
        load();
    }, [load]);

    let status: FetchStatus = "succeeded";
    if (statuses.includes("failed")) status = "failed";
    else if (statuses.some((s) => s === "idle" || s === "loading")) {
        status = "loading";
    }

    // retry ponovno pokreće samo ono što je palo
    return { status, error, retry: load };
}