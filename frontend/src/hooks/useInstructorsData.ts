import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchCandidates } from "../store/candidatesSlice";
import { fetchCategories } from "../store/categoriesSlice";
import { fetchInstructors } from "../store/instructorsSlice";
import { fetchLessons } from "../store/lessonsSlice";
import type { FetchStatus } from "../store/types";

interface Options {
  // detalj instruktora treba i njegove kandidate i vožnje
  withRelated?: boolean;
}

// Osigurava da su instruktori i kategorije (i kandidati s vožnjama) u storeu.
// Što je već dohvaćeno ne dohvaća se ponovno (condition u thunkovima).
export function useInstructorsData({ withRelated = false }: Options = {}) {
  const dispatch = useAppDispatch();

  const instructorsStatus = useAppSelector((state) => state.instructors.status);
  const categoriesStatus = useAppSelector((state) => state.categories.status);
  const candidatesStatus = useAppSelector((state) => state.candidates.status);
  const lessonsStatus = useAppSelector((state) => state.lessons.status);
  const statuses: Array<FetchStatus> = [
    instructorsStatus,
    categoriesStatus,
    withRelated ? candidatesStatus : "succeeded",
    withRelated ? lessonsStatus : "succeeded",
  ];
  const error = useAppSelector(
    (state) =>
      state.instructors.error ??
      state.categories.error ??
      (withRelated
        ? (state.candidates.error ?? state.lessons.error)
        : undefined),
  );

  const load = useCallback(() => {
    dispatch(fetchInstructors());
    dispatch(fetchCategories());
    if (withRelated) {
      dispatch(fetchCandidates());
      dispatch(fetchLessons());
    }
  }, [dispatch, withRelated]);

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
