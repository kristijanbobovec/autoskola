import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronUpDownIcon,
} from "@heroicons/react/24/outline";
import type { SortDirection } from "../../types/types";

interface SortableHeaderArgs {
  children: string;
  direction?: SortDirection;
  onSort?: () => void;
  className?: string;
}

const ariaSort = {
  asc: "ascending",
  desc: "descending",
} as const;

export default function SortableHeader({
  children,
  direction,
  onSort,
  className = "",
}: SortableHeaderArgs) {
  const Icon = !direction
    ? ChevronUpDownIcon
    : direction === "asc"
      ? ArrowUpIcon
      : ArrowDownIcon;

  return (
    <th
      scope="col"
      aria-sort={direction ? ariaSort[direction] : "none"}
      className={`px-2 py-2 text-left ${className}`}
    >
      <button
        type="button"
        onClick={onSort}
        className={`inline-flex items-center gap-1.5 rounded-md whitespace-nowrap px-2 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors hover:bg-slate-100 ${direction ? "text-slate-900" : "text-slate-600"}`}
      >
        {children}
        <Icon
          className={`size-3.5 ${direction ? "text-blue-600" : "text-slate-500"}`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
    </th>
  );
}
