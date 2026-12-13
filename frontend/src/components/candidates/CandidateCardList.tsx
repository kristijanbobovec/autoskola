import { Link } from "react-router";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Badge from "../Badge";
import CategoryBadge from "../CategoryBadge";
import type { Candidate } from "../../types/Candidate";
import { formatDate } from "../../logic/formatDate";

interface CandidateCardListArgs {
  candidates: Array<Candidate>;
  onCardClick?: (candidate: Candidate) => void;
  // state za <Link> na detalje (npr. filtri liste)
  linkState?: unknown;
}

const termStyle = "text-xs text-slate-500";
const detailStyle = "mt-0.5 text-sm text-slate-800";

// Prikaz ispod lg umjesto tablice (od sm u dva stupca).
export default function CandidateCardList({
  candidates,
  onCardClick,
  linkState,
}: CandidateCardListArgs) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
      {candidates.map((candidate) => (
        <li
          key={candidate.id}
          onClick={() => onCardClick?.(candidate)}
          className="flex cursor-pointer flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-colors active:bg-slate-50"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                to={`/candidates/${candidate.id}`}
                state={linkState}
                onClick={(e) => e.stopPropagation()}
                className="rounded-sm text-base font-semibold text-slate-900"
              >
                {candidate.firstName} {candidate.lastName}
              </Link>
              <p className="text-sm text-slate-600 tabular-nums">
                {candidate.candidateNumber}
              </p>
            </div>
            <ChevronRightIcon
              className="mt-0.5 size-5 shrink-0 text-slate-500"
              aria-hidden="true"
            />
          </div>

          <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5">
            <div>
              <dt className={termStyle}>Kategorija</dt>
              <dd className="mt-0.5">
                {candidate.category ? (
                  <CategoryBadge>{candidate.category.code}</CategoryBadge>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className={termStyle}>Propisi</dt>
              <dd className="mt-0.5">
                <Badge
                  status={candidate.theoryPassed ? "passed" : "notPassed"}
                />
              </dd>
            </div>
            <div>
              <dt className={termStyle}>Instruktor</dt>
              <dd className={detailStyle}>
                {candidate.instructor
                  ? `${candidate.instructor.firstName} ${candidate.instructor.lastName}`
                  : "—"}
              </dd>
            </div>
            <div>
              <dt className={termStyle}>Datum upisa</dt>
              <dd className={`${detailStyle} tabular-nums`}>
                {formatDate(candidate.enrolledAt)}
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
