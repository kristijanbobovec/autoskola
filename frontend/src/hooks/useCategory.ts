import { useAppSelector } from "../store/hooks";
import {
  selectCategoryById,
  selectCategoryCandidates,
  selectCategoryInstructors,
  selectCategoryStats,
} from "../store/categoriesSelectors";
import { useCategoriesData } from "./useCategoriesData";

// Jedna kategorija, njezini kandidati i instruktori te brojevi.
// Ako su popisi već učitani, ništa se ne dohvaća ponovno.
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
