import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import Badge from "../Badge";
import EmptyState from "../EmptyState";
import type { Lesson } from "../../types/Lesson";
import { formatDate } from "../../utils/formatDate";
import { formatMinutes, lessonEndTime } from "../../utils/lessonTime";

export interface LessonSummary {
  completed: number;
  scheduled: number;
  drivenMinutes: number;
}

interface CandidateLessonsArgs {
  lessons: Array<Lesson>;
  summary: LessonSummary;
  // gumb "Zakaži vožnju" u zaglavlju
  action?: React.ReactNode;
}

const headStyle =
  "px-4 py-3 text-left text-xs font-semibold tracking-wider text-slate-600 uppercase";

function instructorName(lesson: Lesson) {
  return lesson.instructor
    ? `${lesson.instructor.firstName} ${lesson.instructor.lastName}`
    : "—";
}

function timeRange(lesson: Lesson) {
  return `${lesson.startTime}–${lessonEndTime(lesson.startTime, lesson.durationMinutes)}`;
}

export default function CandidateLessons({
  lessons,
  summary,
  action,
}: CandidateLessonsArgs) {
  const stats = [
    { label: "Odrađene vožnje", value: summary.completed },
    { label: "Zakazane vožnje", value: summary.scheduled },
    { label: "Ukupno odvoženo", value: formatMinutes(summary.drivenMinutes) },
  ];

  return (
    <section
      aria-labelledby="lessons-title"
      className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
        <h2
          id="lessons-title"
          className="text-base font-semibold text-slate-900"
        >
          Vožnje
        </h2>
        {action}
      </header>

      <dl className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-1 px-4 py-3 sm:px-6"
          >
            <dt className="text-xs text-slate-500">{stat.label}</dt>
            <dd className="text-lg font-semibold text-slate-900 tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {lessons.length === 0 ? (
        <EmptyState
          icon={CalendarDaysIcon}
          title="Još nema vožnji"
          description="Zakazane i odrađene vožnje kandidata prikazat će se ovdje."
        />
      ) : (
        <>
          {/* Desktop */}
          <table className="hidden w-full text-sm md:table">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th scope="col" className={headStyle}>
                  Datum
                </th>
                <th scope="col" className={headStyle}>
                  Vrijeme
                </th>
                <th scope="col" className={headStyle}>
                  Instruktor
                </th>
                <th scope="col" className={headStyle}>
                  Napomena
                </th>
                <th scope="col" className={headStyle}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson) => (
                <tr
                  key={lesson.id}
                  className="border-b border-slate-100 last:border-b-0"
                >
                  <td className="h-12 px-4 whitespace-nowrap text-slate-900 tabular-nums">
                    {formatDate(lesson.date)}
                  </td>
                  <td className="px-4 whitespace-nowrap text-slate-700 tabular-nums">
                    {timeRange(lesson)}
                    <span className="ml-1.5 text-slate-500">
                      ({lesson.durationMinutes} min)
                    </span>
                  </td>
                  <td className="px-4 text-slate-700">
                    {instructorName(lesson)}
                  </td>
                  <td className="max-w-64 truncate px-4 text-slate-600">
                    {lesson.note || "—"}
                  </td>
                  <td className="px-4">
                    <Badge status={lesson.status ?? "scheduled"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobitel */}
          <ul className="divide-y divide-slate-100 md:hidden">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="flex flex-col gap-1.5 px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-slate-900 tabular-nums">
                    {formatDate(lesson.date)}{" "}
                    <span className="font-normal text-slate-600">
                      {timeRange(lesson)}
                    </span>
                  </p>
                  <Badge status={lesson.status ?? "scheduled"} />
                </div>
                <p className="text-sm text-slate-600">
                  {instructorName(lesson)} · {lesson.durationMinutes} min
                </p>
                {lesson.note && (
                  <p className="text-sm text-slate-500">{lesson.note}</p>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
