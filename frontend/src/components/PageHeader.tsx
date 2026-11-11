interface HeadingArgs {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

// children = akcije (npr. "Novi kandidat"); na mobitelu idu ispod naslova.
export default function PageHeader({ title, subtitle, children }: HeadingArgs) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}
