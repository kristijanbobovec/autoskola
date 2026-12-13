import { useCategoriesData } from "./useCategoriesData";
import { useAppSelector } from "../store/hooks";
import {
  selectCategoryById,
  selectCategoryCandidates,
  selectCategoryInstructors,
  selectCategoryStats,
} from "../store/categoriesSelectors";

export function useCategory(id: number) {
  const { status, error, retry } = useCategoriesData();

  const category = useAppSelector((state) => selectCategoryById(state, id));
  const candidates = useAppSelector((state) =>
    selectCategoryCandidates(state, id),
  );
  const instructors = useAppSelector((state) =>
    selectCategoryInstructors(state, id),
  );
  const stats = useAppSelector((state) => selectCategoryStats(state, id));

  return { category, candidates, instructors, stats, status, error, retry };
}
