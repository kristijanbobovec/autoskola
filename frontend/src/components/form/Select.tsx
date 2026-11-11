import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { fieldStyle } from "./Input";

interface SelectArgs extends React.ComponentProps<"select"> {
  children: React.ReactNode;
  compact?: boolean;
}

// compact: mali select (npr. "Po stranici"), na mobitelu ostaje 44 px.
const compactStyle =
  "block h-11 rounded-lg border border-slate-300 bg-white text-base text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none lg:h-8 lg:text-sm";

export default function Select({
  children,
  compact = false,
  className = "",
  ...props
}: SelectArgs) {
  return (
    <div className={`relative ${className}`}>
      <select
        className={`appearance-none ${compact ? `${compactStyle} pr-8 pl-2.5` : `${fieldStyle} pr-9 pl-3`}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-slate-500 ${compact ? "right-2.5 size-3.5" : "right-3 size-4"}`}
        aria-hidden="true"
      />
    </div>
  );
}
