import { useAppSelector } from "../store/hooks";
import {
  selectInstructorById,
  selectInstructorCandidates,
  selectInstructorLessons,
  selectInstructorStats,
} from "../store/instructorsSelectors";
import { useInstructorsData } from "./useInstructorsData";

// Jedan instruktor (s kategorijom), njegovi kandidati, vožnje i brojevi.
// Ako je popis već učitan, ništa se ne dohvaća ponovno.
export function useInstructor(id: number) {
  const { status, error, retry } = useInstructorsData({ withRelated: true });

  const instructor = useAppSelector((state) => selectInstructorById(state, id));
  const candidates = useAppSelector((state) =>
    selectInstructorCandidates(state, id),
  );
  const lessons = useAppSelector((state) => selectInstructorLessons(state, id));
  const stats = useAppSelector((state) => selectInstructorStats(state, id));

  return { instructor, candidates, lessons, stats, status, error, retry };
}
