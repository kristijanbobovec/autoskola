export interface DetailRecord {
  label: string;
  value: React.ReactNode;
}

interface DetailCardArgs {
  title: string;
  items: Array<DetailRecord>;
}

// Kartica s parovima "oznaka – vrijednost" (detalji kandidata, instruktora…)
export default function DetailCard({ title, items }: DetailCardArgs) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <h2 className="border-b border-slate-200 px-4 py-3 text-base font-semibold text-slate-900 sm:px-6">
        {title}
      </h2>
      <dl className="divide-y divide-slate-100">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"
          >
            <dt className="text-sm text-slate-500">{item.label}</dt>
            <dd className="text-sm text-slate-900 sm:col-span-2">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
