import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Button from "../Button";
import type { Lesson } from "../../types/Lesson";

interface LessonStatusActionsArgs {
  lesson: Lesson;
  onComplete?: (lesson: Lesson) => void;
  onCancel?: (lesson: Lesson) => void;
}

// Dopušteni prijelazi: scheduled → completed | cancelled
export default function LessonStatusActions({
  lesson,
  onComplete,
  onCancel,
}: LessonStatusActionsArgs) {
  if ((lesson.status ?? "scheduled") !== "scheduled") return null;

  return (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onComplete?.(lesson)}
      >
        <CheckIcon className="size-3.5" aria-hidden="true" />
        Odrađeno
      </Button>
      <Button variant="ghost" size="sm" onClick={() => onCancel?.(lesson)}>
        <XMarkIcon className="size-3.5" aria-hidden="true" />
        Otkaži
      </Button>
    </div>
  );
}
