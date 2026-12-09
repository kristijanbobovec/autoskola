import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchCandidates } from "../store/candidatesSlice";
import { fetchCategories } from "../store/categoriesSlice";
import { fetchInstructors } from "../store/instructorsSlice";
import type { FetchStatus } from "../store/types";

// Kategorije te kandidati i instruktori, iz kojih se računaju brojevi uz
// svaku kategoriju. Što je već dohvaćeno ne dohvaća se ponovno.
export function useCategoriesData() {
  const dispatch = useAppDispatch();

  const categoriesStatus = useAppSelector((state) => state.categories.status);
  const candidatesStatus = useAppSelector((state) => state.candidates.status);
  const instructorsStatus = useAppSelector((state) => state.instructors.status);
  const statuses: Array<FetchStatus> = [
    categoriesStatus,
    candidatesStatus,
    instructorsStatus,
  ];
  const error = useAppSelector(
    (state) =>
      state.categories.error ??
      state.candidates.error ??
      state.instructors.error,
  );

  const load = useCallback(() => {
    dispatch(fetchCategories());
    dispatch(fetchCandidates());
    dispatch(fetchInstructors());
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
