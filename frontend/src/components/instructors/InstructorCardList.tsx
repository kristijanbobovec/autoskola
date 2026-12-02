import { Link } from "react-router";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Avatar from "../Avatar";
import CategoryBadge from "../CategoryBadge";
import type { Instructor } from "../../types/Instructor";

interface InstructorCardListArgs {
  instructors: Array<Instructor>;
  onCardClick?: (instructor: Instructor) => void;
}

// Prikaz ispod lg umjesto tablice
export default function InstructorCardList({
  instructors,
  onCardClick,
}: InstructorCardListArgs) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
      {instructors.map((instructor) => (
        <li
          key={instructor.id}
          onClick={() => onCardClick?.(instructor)}
          className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-colors active:bg-slate-50"
        >
          <Avatar
            firstName={instructor.firstName}
            lastName={instructor.lastName}
            size="lg"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <Link
                to={`/instructors/${instructor.id}`}
                onClick={(e) => e.stopPropagation()}
                className="truncate rounded-sm text-base font-semibold text-slate-900"
              >
                {instructor.firstName} {instructor.lastName}
              </Link>
              {instructor.category && (
                <CategoryBadge>{instructor.category.code}</CategoryBadge>
              )}
            </div>
            <p className="truncate text-sm text-slate-600">
              {instructor.email}
            </p>
            {instructor.phone && (
              <p className="text-sm text-slate-500 tabular-nums">
                {instructor.phone}
              </p>
            )}
          </div>
          <ChevronRightIcon
            className="size-5 shrink-0 text-slate-500"
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );
}
