import { Link } from "react-router";
import Badge from "../Badge";
import LessonStatusActions from "./LessonStatusActions";
import type { Lesson } from "../../types/Lesson";
import { formatDate } from "../../utils/formatDate";
import { lessonEndTime } from "../../utils/lessonTime";

interface LessonCardListArgs {
  lessons: Array<Lesson>;
  onComplete?: (lesson: Lesson) => void;
  onCancel?: (lesson: Lesson) => void;
  // gostu se radnje ne prikazuju (design.md)
  showActions?: boolean;
}

// Prikaz ispod lg umjesto tablice
export default function LessonCardList({
  lessons,
  onComplete,
  onCancel,
  showActions = true,
}: LessonCardListArgs) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
      {lessons.map((lesson) => (
        <li
          key={lesson.id}
          className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                to={`/lessons/${lesson.id}`}
                className="font-semibold text-slate-900 tabular-nums hover:text-blue-700"
              >
                {formatDate(lesson.date)}
              </Link>
              <p className="text-sm text-slate-600 tabular-nums">
                {lesson.startTime}–
                {lessonEndTime(lesson.startTime, lesson.durationMinutes)} ·{" "}
                {lesson.durationMinutes} min
              </p>
            </div>
            <Badge status={lesson.status ?? "scheduled"} />
          </div>

          <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
            <div>
              <dt className="text-xs text-slate-500">Kandidat</dt>
              <dd className="mt-0.5 truncate text-sm text-slate-800">
                {lesson.candidate ? (
                  <Link
                    to={`/candidates/${lesson.candidateId}`}
                    className="font-medium hover:text-blue-700"
                  >
                    {lesson.candidate.firstName} {lesson.candidate.lastName}
                  </Link>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Instruktor</dt>
              <dd className="mt-0.5 truncate text-sm text-slate-800">
                {lesson.instructor ? (
                  <Link
                    to={`/instructors/${lesson.instructorId}`}
                    className="hover:text-blue-700"
                  >
                    {lesson.instructor.firstName} {lesson.instructor.lastName}
                  </Link>
                ) : (
                  "—"
                )}
              </dd>
            </div>
          </dl>

          {lesson.note && (
            <p className="text-sm text-slate-500">{lesson.note}</p>
          )}

          {showActions && (
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <LessonStatusActions
                lesson={lesson}
                onComplete={onComplete}
                onCancel={onCancel}
              />
              <Link
                to={`/lessons/${lesson.id}/edit`}
                className="ml-auto text-sm font-medium text-blue-700 hover:underline"
              >
                Uredi
              </Link>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
