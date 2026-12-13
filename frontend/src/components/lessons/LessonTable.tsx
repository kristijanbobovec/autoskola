import { Link } from "react-router";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import Badge from "../Badge";
import SortableHeader from "../table/SortableHeader";
import LessonStatusActions from "./LessonStatusActions";
import { lessonSortFields } from "../../config/config";
import type { Lesson } from "../../types/Lesson";
import type { SortState } from "../../types/types";
import { formatDate } from "../../logic/formatDate";
import { lessonEndTime } from "../../logic/lessonTime";

interface LessonTableArgs {
  lessons: Array<Lesson>;
  sort?: SortState;
  onSort?: (field: string) => void;
  onComplete?: (lesson: Lesson) => void;
  onCancel?: (lesson: Lesson) => void;
  // gostu se stupac s radnjama ne prikazuje (design.md)
  showActions?: boolean;
  children?: React.ReactNode; // podnožje, npr. <Pagination />
}

const columnWidths = ["w-32", "w-40", "", "", "w-32"];

export default function LessonTable({
  lessons,
  sort,
  onSort,
  onComplete,
  onCancel,
  showActions = true,
  children,
}: LessonTableArgs) {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:block">
      <table className="w-full table-fixed text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            {lessonSortFields.map((column, index) => (
              <SortableHeader
                key={column.field}
                className={columnWidths[index]}
                direction={
                  sort?.field === column.field ? sort.direction : undefined
                }
                onSort={() => onSort?.(column.field)}
              >
                {column.label}
              </SortableHeader>
            ))}
            {showActions && (
              <th
                scope="col"
                className="w-64 px-4 text-right text-xs font-semibold tracking-wider text-slate-600 uppercase"
              >
                Radnje
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {lessons.map((lesson) => (
            <tr
              key={lesson.id}
              className="border-b border-slate-100 last:border-b-0"
            >
              <td className="h-14 px-4 tabular-nums">
                <Link
                  to={`/lessons/${lesson.id}`}
                  className="font-medium text-slate-900 hover:text-blue-700"
                >
                  {formatDate(lesson.date)}
                </Link>
              </td>
              <td className="px-4 text-slate-700 tabular-nums">
                {lesson.startTime}–
                {lessonEndTime(lesson.startTime, lesson.durationMinutes)}
                <span className="ml-1.5 text-slate-500">
                  ({lesson.durationMinutes} min)
                </span>
              </td>
              <td className="truncate px-4">
                {lesson.candidate ? (
                  <Link
                    to={`/candidates/${lesson.candidateId}`}
                    className="font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {lesson.candidate.firstName} {lesson.candidate.lastName}
                  </Link>
                ) : (
                  "—"
                )}
              </td>
              <td className="truncate px-4 text-slate-700">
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
              </td>
              <td className="px-4">
                <Badge status={lesson.status ?? "scheduled"} />
              </td>
              {showActions && (
                <td className="px-4">
                  <div className="flex items-center justify-end gap-2">
                    <LessonStatusActions
                      lesson={lesson}
                      onComplete={onComplete}
                      onCancel={onCancel}
                    />
                    <Link
                      to={`/lessons/${lesson.id}/edit`}
                      aria-label="Uredi vožnju"
                      className="inline-flex size-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <PencilSquareIcon className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {children}
    </div>
  );
}
