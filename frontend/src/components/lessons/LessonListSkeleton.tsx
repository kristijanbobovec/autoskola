import Spinner from "../Spinner";
import { lessonSortFields } from "../../config/config";

interface LessonListSkeletonArgs {
  rows?: number;
  showActions?: boolean;
}

// Različite širine da skeleton ne izgleda kao mreža.
const nameWidths = [
  "w-3/5",
  "w-2/5",
  "w-3/4",
  "w-1/2",
  "w-2/3",
  "w-2/5",
  "w-1/2",
  "w-1/2",
];
const columnWidths = ["w-32", "w-40", "", "", "w-32"];

const barStyle = "h-3 rounded bg-slate-200";

export default function LessonListSkeleton({
  rows = 8,
  showActions = true,
}: LessonListSkeletonArgs) {
  const items = Array.from({ length: rows }, (_, i) => i);

  return (
    <div aria-busy="true">
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:block">
        <table className="w-full table-fixed text-sm" aria-hidden="true">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {lessonSortFields.map((column, index) => (
                <th
                  key={column.field}
                  className={`h-12 px-4 text-left text-xs font-semibold tracking-wider text-slate-600 uppercase ${columnWidths[index]}`}
                >
                  {column.label}
                </th>
              ))}
              {showActions && <th className="w-64" />}
            </tr>
          </thead>
          <tbody className="animate-pulse motion-reduce:animate-none">
            {items.map((i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="h-14 px-4">
                  <div className={`${barStyle} w-24`} />
                </td>
                <td className="px-4">
                  <div className={`${barStyle} w-28`} />
                </td>
                <td className="px-4">
                  <div
                    className={`${barStyle} ${nameWidths[i % nameWidths.length]}`}
                  />
                </td>
                <td className="px-4">
                  <div
                    className={`${barStyle} ${nameWidths[(i + 3) % nameWidths.length]}`}
                  />
                </td>
                <td className="px-4">
                  <div className="h-5 w-24 rounded-full bg-slate-200" />
                </td>
                {showActions && (
                  <td className="px-4">
                    <div className="ml-auto h-8 w-40 rounded-lg bg-slate-200" />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        <div
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-slate-600"
        >
          <Spinner className="text-blue-600" />
          Učitavanje vožnji…
        </div>
      </div>

      {/* Mobitel */}
      <div className="flex flex-col gap-3 lg:hidden">
        <ul
          className="grid animate-pulse grid-cols-1 gap-3 motion-reduce:animate-none sm:grid-cols-2"
          aria-hidden="true"
        >
          {items.slice(0, 3).map((i) => (
            <li
              key={i}
              className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-1 flex-col gap-2">
                  <div
                    className={`h-4 rounded bg-slate-200 ${nameWidths[i]}`}
                  />
                  <div className={`${barStyle} w-32`} />
                </div>
                <div className="h-5 w-24 rounded-full bg-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={`${barStyle} w-28`} />
                <div className={`${barStyle} w-24`} />
              </div>
            </li>
          ))}
        </ul>

        <div
          role="status"
          className="flex items-center justify-center gap-2 py-2 text-sm text-slate-600"
        >
          <Spinner className="text-blue-600" />
          Učitavanje vožnji…
        </div>
      </div>
    </div>
  );
}
