import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useCallback, useEffect } from "react";
import { fetchCategories } from "../store/categoriesSlice";
import { fetchCandidates } from "../store/candidatesSlice";
import { fetchInstructors } from "../store/instructorsSlice";
import type { FetchStatus } from "../store/types";

export function useCategoriesData() {
  const dispatch = useAppDispatch();

  const load = useCallback(() => {
    dispatch(fetchCategories());
    dispatch(fetchCandidates());
    dispatch(fetchInstructors());
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  const categoriesStatus = useAppSelector((state) => state.categories.status);
  const candidatesStatus = useAppSelector((state) => state.candidates.status);
  const instructorStatus = useAppSelector((state) => state.instructors.status);
  const statuses: Array<FetchStatus> = [
    categoriesStatus,
    candidatesStatus,
    instructorStatus,
  ];

  const error = useAppSelector(
    (state) =>
      state.categories.error ??
      state.candidates.error ??
      state.instructors.error,
  );

  let status: FetchStatus = "succeeded";
  if (statuses.includes("failed")) status = "failed";
  else if (statuses.some((s) => s === "idle" || s === "loading"))
    status = "loading";

  return { status, error, retry: load };
}
