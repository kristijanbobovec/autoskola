import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchCandidates } from "../store/candidatesSlice";
import { fetchCategories } from "../store/categoriesSlice";
import { fetchInstructors } from "../store/instructorsSlice";
import { fetchLessons } from "../store/lessonsSlice";
import type { FetchStatus } from "../store/types";

// Vožnje te kandidati, instruktori i kategorije koji se uz njih prikazuju.
// Što je već dohvaćeno ne dohvaća se ponovno (condition u thunkovima).
export function useLessonsData() {
  const dispatch = useAppDispatch();

  const lessonsStatus = useAppSelector((state) => state.lessons.status);
  const candidatesStatus = useAppSelector((state) => state.candidates.status);
  const instructorsStatus = useAppSelector((state) => state.instructors.status);
  const categoriesStatus = useAppSelector((state) => state.categories.status);
  const statuses: Array<FetchStatus> = [
    lessonsStatus,
    candidatesStatus,
    instructorsStatus,
    categoriesStatus,
  ];
  const error = useAppSelector(
    (state) =>
      state.lessons.error ??
      state.candidates.error ??
      state.instructors.error ??
      state.categories.error,
  );

  const load = useCallback(() => {
    dispatch(fetchLessons());
    dispatch(fetchCandidates());
    dispatch(fetchInstructors());
    dispatch(fetchCategories());
  }, [dispatch]);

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
