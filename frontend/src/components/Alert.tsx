import {
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

type AlertVariant = "error" | "success" | "info" | "warning";

interface AlertArgs {
  variant: AlertVariant;
  title?: string;
  children?: React.ReactNode;
  onRetry?: () => void;
}

interface AlertRecord {
  style: string;
  iconStyle: string;
  icon: React.ComponentType<React.ComponentProps<"svg">>;
}

const alerts: Record<AlertVariant, AlertRecord> = {
  error: {
    style: "bg-red-50 border-red-200 text-red-800",
    iconStyle: "text-red-600",
    icon: XCircleIcon,
  },
  success: {
    style: "bg-green-50 border-green-200 text-green-800",
    iconStyle: "text-green-600",
    icon: CheckCircleIcon,
  },
  info: {
    style: "bg-blue-50 border-blue-200 text-blue-800",
    iconStyle: "text-blue-600",
    icon: InformationCircleIcon,
  },
  warning: {
    style: "bg-amber-50 border-amber-200 text-amber-800",
    iconStyle: "text-amber-600",
    icon: ExclamationTriangleIcon,
  },
};

export default function Alert({
  variant,
  title,
  children,
  onRetry,
}: AlertArgs) {
  const { style, iconStyle, icon: Icon } = alerts[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex gap-3 rounded-lg border p-4 text-sm ${style}`}
    >
      <Icon className={`size-5 shrink-0 ${iconStyle}`} aria-hidden="true" />

      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex flex-col gap-1">
          {title && <p className="font-semibold">{title}</p>}
          {children && <div className="text-sm/5">{children}</div>}
        </div>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-sm font-semibold text-red-800 ring-1 ring-inset ring-red-200 transition-colors hover:bg-red-50 sm:h-9"
          >
            <ArrowPathIcon className="size-4" aria-hidden="true" />
            Pokušaj ponovno
          </button>
        )}
      </div>
    </div>
  );
}
