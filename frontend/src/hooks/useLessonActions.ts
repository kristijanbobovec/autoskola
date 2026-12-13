import { useAuth } from "../context/AuthContext";
import { useAppDispatch } from "../store/hooks";
import { changeLessonStatus } from "../store/lessonsSlice";
import type { Lesson } from "../types/Lesson";
import type { LessonStatus } from "../types/types";
import { notify } from "../utils/notify";

// Prijelaz statusa (PATCH) s popisa i s detalja vožnje.
// Ishod ide u obavijest jer radnja nema vlastiti obrazac.
export function useLessonActions() {
  const dispatch = useAppDispatch();
  const { token } = useAuth();

  async function setStatus(lesson: Lesson, status: LessonStatus) {
    const result = await dispatch(
      changeLessonStatus({ id: lesson.id, status, token }),
    );

    if (changeLessonStatus.fulfilled.match(result)) {
      notify.success(
        status === "completed"
          ? "Vožnja je označena odrađenom."
          : "Vožnja je otkazana.",
      );
      return;
    }
    notify.error("Status vožnje nije promijenjen.", result.payload);
  }

  return {
    complete: (lesson: Lesson) => setStatus(lesson, "completed"),
    cancel: (lesson: Lesson) => setStatus(lesson, "cancelled"),
  };
}
