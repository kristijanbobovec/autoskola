import { CheckIcon, ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";

export type BadgeStatus =
  "scheduled" | "completed" | "cancelled" | "passed" | "notPassed";

interface BadgeArgs {
  status: BadgeStatus;
}

interface BadgeRecord {
  label: string;
  style: string;
  icon?: React.ComponentType<React.ComponentProps<"svg">>;
  dot?: string;
}

const baseStyle =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs/[22px] font-medium ring-1 ring-inset";

const badges: Record<BadgeStatus, BadgeRecord> = {
  scheduled: {
    label: "Zakazano",
    style: "bg-blue-50 text-blue-700 ring-blue-200",
    icon: ClockIcon,
  },
  completed: {
    label: "Odrađeno",
    style: "bg-green-50 text-green-800 ring-green-200",
    icon: CheckIcon,
  },
  cancelled: {
    label: "Otkazano",
    style: "bg-slate-100 text-slate-600 ring-slate-200",
    icon: XMarkIcon,
  },
  passed: {
    label: "Položeno",
    style: "bg-green-50 text-green-800 ring-green-200",
    dot: "bg-green-600",
  },
  notPassed: {
    label: "Nije položeno",
    style: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-600",
  },
};

export default function Badge({ status }: BadgeArgs) {
  const { label, style, icon: Icon, dot } = badges[status];

  return (
    <span className={`${baseStyle} ${style}`}>
      {Icon && <Icon className="size-3" aria-hidden="true" />}
      {dot && (
        <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
