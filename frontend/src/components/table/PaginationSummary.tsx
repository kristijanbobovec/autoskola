interface PaginationSummaryArgs {
  page: number;
  pageSize: number;
  total: number;
  className?: string;
}

export default function PaginationSummary({
  page,
  pageSize,
  total,
  className = "",
}: PaginationSummaryArgs) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <p className={`text-sm text-slate-600 tabular-nums ${className}`}>
      Prikazano{" "}
      <span className="font-semibold text-slate-900">
        {from}–{to}
      </span>{" "}
      od <span className="font-semibold text-slate-900">{total}</span>
    </p>
  );
}
