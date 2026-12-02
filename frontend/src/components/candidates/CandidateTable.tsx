import { Link } from "react-router";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Badge from "../Badge";
import CategoryBadge from "../CategoryBadge";
import SortableHeader from "../table/SortableHeader";
import { candidateSortFields } from "../../config/config";
import type { Candidate } from "../../types/Candidate";
import type { SortState } from "../../types/types";
import { formatDate } from "../../utils/formatDate";

interface CandidateTableArgs {
  candidates: Array<Candidate>;
  sort?: SortState;
  onSort?: (field: string) => void;
  onRowClick?: (candidate: Candidate) => void;
  // state za <Link> na detalje (npr. filtri liste)
  linkState?: unknown;
  // podnožje tablice, npr. <Pagination />
  children?: React.ReactNode;
}

// Širine stupaca redom kao u candidateSortFields; ime i instruktor dijele ostatak.
const columnWidths = ["w-40", "", "w-30", "", "w-36", "w-40"];

export default function CandidateTable({
  candidates,
  sort,
  onSort,
  onRowClick,
  linkState,
  children,
}: CandidateTableArgs) {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:block">
      <table className="w-full table-fixed text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            {candidateSortFields.map((column, index) => (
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
          {candidates.map((candidate) => (
            <tr
              key={candidate.id}
              onClick={() => onRowClick?.(candidate)}
              className="cursor-pointer border-b border-slate-100 transition-colors last:border-b-0 hover:bg-slate-50"
            >
              <td className="h-14 px-4 text-slate-600 tabular-nums">
                {candidate.candidateNumber}
              </td>
              <td className="truncate px-4">
                <Link
                  to={`/candidates/${candidate.id}`}
                  state={linkState}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-sm font-semibold text-slate-900 hover:text-blue-700"
                >
                  {candidate.firstName} {candidate.lastName}
                </Link>
              </td>
              <td className="px-4">
                {candidate.category ? (
                  <CategoryBadge>{candidate.category.code}</CategoryBadge>
                ) : (
                  <span className="text-slate-500">—</span>
                )}
              </td>
              <td className="truncate px-4 text-slate-700">
                {candidate.instructor
                  ? `${candidate.instructor.firstName} ${candidate.instructor.lastName}`
                  : "—"}
              </td>
              <td className="px-4 text-slate-700 tabular-nums">
                {formatDate(candidate.enrolledAt)}
              </td>
              <td className="px-4">
                <Badge
                  status={candidate.theoryPassed ? "passed" : "notPassed"}
                />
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
