import { useId } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import Select from "../form/Select";
import PaginationSummary from "./PaginationSummary";
import { pageSizeOptions } from "../../config/config";

interface PaginationArgs {
  page: number;
  pageSize: number;
  total: number;
  // desktop: podnožje tablice, mobile: ispod kartica
  variant?: "desktop" | "mobile";
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

const stepStyle =
  "inline-flex items-center gap-1 rounded-lg bg-white px-3 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 transition-colors hover:bg-slate-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const pageStyle =
  "inline-flex size-9 items-center justify-center rounded-lg text-sm tabular-nums transition-colors";
const inactivePageStyle = "font-medium text-slate-700 hover:bg-slate-100";
const activePageStyle = "bg-blue-600 font-semibold text-white";

// 1 … 4 5 6 … 12
function getPageItems(page: number, totalPages: number): Array<number | "…"> {
  if (totalPages <= 7)
    return Array.from({ length: totalPages }, (_, i) => i + 1);

  const start = Math.max(2, Math.min(page - 1, totalPages - 4));
  const end = Math.min(totalPages - 1, Math.max(page + 1, 5));
  const items: Array<number | "…"> = [1];

  if (start > 2) items.push("…");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < totalPages - 1) items.push("…");
  items.push(totalPages);

  return items;
}

export default function Pagination({
  page,
  pageSize,
  total,
  variant = "desktop",
  onPageChange,
  onPageSizeChange,
}: PaginationArgs) {
  const pageSizeId = useId();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const isFirst = page <= 1;
  const isLast = page >= totalPages;

  function goTo(target: number) {
    if (target < 1 || target > totalPages || target === page) return;
    onPageChange?.(target);
  }

  const pageSizeSelect = (
    <div className="flex items-center gap-2">
      <label htmlFor={pageSizeId} className="text-sm text-slate-600">
        Po stranici
      </label>
      <Select
        compact
        id={pageSizeId}
        value={pageSize}
        onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
      >
        {pageSizeOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    </div>
  );

  const previous = (
    <button
      type="button"
      aria-disabled={isFirst || undefined}
      onClick={() => goTo(page - 1)}
      className={`${stepStyle} ${variant === "mobile" ? "h-11" : "h-9"}`}
    >
      <ChevronLeftIcon className="size-4" aria-hidden="true" />
      Prethodna
    </button>
  );

  const next = (
    <button
      type="button"
      aria-disabled={isLast || undefined}
      onClick={() => goTo(page + 1)}
      className={`${stepStyle} ${variant === "mobile" ? "h-11" : "h-9"}`}
    >
      Sljedeća
      <ChevronRightIcon className="size-4" aria-hidden="true" />
    </button>
  );

  if (variant === "mobile") {
    return (
      <div className="flex flex-col items-center gap-4">
        <nav
          aria-label="Straničenje"
          className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-3"
        >
          {previous}
          <p className="text-center text-sm text-slate-600 tabular-nums">
            Stranica{" "}
            <span className="font-semibold text-slate-900">{page}</span> od{" "}
            <span className="font-semibold text-slate-900">{totalPages}</span>
          </p>
          {next}
        </nav>
        {pageSizeSelect}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-4 py-3">
      <div className="flex items-center gap-6">
        <PaginationSummary page={page} pageSize={pageSize} total={total} />
        {pageSizeSelect}
      </div>

      <nav aria-label="Straničenje" className="flex items-center gap-1">
        {previous}
        {getPageItems(page, totalPages).map((item, index) =>
          item === "…" ? (
            <span
              key={`ellipsis-${index}`}
              className="inline-flex size-9 items-center justify-center text-sm text-slate-500"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Stranica ${item}`}
              aria-current={item === page ? "page" : undefined}
              onClick={() => goTo(item)}
              className={`${pageStyle} ${item === page ? activePageStyle : inactivePageStyle}`}
            >
              {item}
            </button>
          ),
        )}
        {next}
      </nav>
    </div>
  );
}
