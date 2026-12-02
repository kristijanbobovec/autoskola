import { Link } from "react-router";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Avatar from "../Avatar";
import CategoryBadge from "../CategoryBadge";
import SortableHeader from "../table/SortableHeader";
import { instructorSortFields } from "../../config/config";
import type { Instructor } from "../../types/Instructor";
import type { SortState } from "../../types/types";

interface InstructorTableArgs {
  instructors: Array<Instructor>;
  sort?: SortState;
  onSort?: (field: string) => void;
  onRowClick?: (instructor: Instructor) => void;
  children?: React.ReactNode; // podnožje, npr. <Pagination />
}

const columnWidths = ["", "w-32", "", "w-44"];

export default function InstructorTable({
  instructors,
  sort,
  onSort,
  onRowClick,
  children,
}: InstructorTableArgs) {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:block">
      <table className="w-full table-fixed text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            {instructorSortFields.map((column, index) => (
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
            <th scope="col" className="w-12">
              <span className="sr-only">Otvori</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {instructors.map((instructor) => (
            <tr
              key={instructor.id}
              onClick={() => onRowClick?.(instructor)}
              className="cursor-pointer border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
            >
              <td className="h-14 px-4">
                <div className="flex items-center gap-3">
                  <Avatar
                    firstName={instructor.firstName}
                    lastName={instructor.lastName}
                  />
                  <Link
                    to={`/instructors/${instructor.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="truncate rounded-sm font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {instructor.firstName} {instructor.lastName}
                  </Link>
                </div>
              </td>
              <td className="px-4">
                {instructor.category ? (
                  <CategoryBadge>{instructor.category.code}</CategoryBadge>
                ) : (
                  <span className="text-slate-500">—</span>
                )}
              </td>
              <td className="truncate px-4 text-slate-700">
                {instructor.email}
              </td>
              <td className="px-4 text-slate-700 tabular-nums">
                {instructor.phone ?? "—"}
              </td>
              <td className="px-4 text-slate-500">
                <ChevronRightIcon className="size-4" aria-hidden="true" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {children}
    </div>
  );
}
