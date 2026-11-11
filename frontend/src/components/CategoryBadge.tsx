interface CategoryBadgeArgs {
  children: string;
}

export default function CategoryBadge({ children }: CategoryBadgeArgs) {
  return (
    <span className="inline-flex min-w-7 items-center justify-center rounded-md bg-slate-100 px-2 text-xs/5 font-semibold text-slate-800 ring-1 ring-inset ring-slate-200">
      {children}
    </span>
  );
}
