interface EmptyStateArgs {
  icon: React.ComponentType<React.ComponentProps<"svg">>;
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  children,
}: EmptyStateArgs) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-600">
        <Icon className="size-6" aria-hidden="true" />
      </div>

      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {description && (
        <p className="max-w-sm text-sm/5 text-slate-600">{description}</p>
      )}

      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}
