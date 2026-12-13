import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { ToastContainer } from "react-toastify";

export type ToastVariant = "success" | "error" | "info" | "warning";

interface ToastRecord {
  icon: React.ComponentType<React.ComponentProps<"svg">>;
  iconStyle: string;
}

const toasts: Record<ToastVariant, ToastRecord> = {
  success: { icon: CheckCircleIcon, iconStyle: "text-green-600" },
  error: { icon: XCircleIcon, iconStyle: "text-red-600" },
  info: { icon: InformationCircleIcon, iconStyle: "text-blue-600" },
  warning: { icon: ExclamationTriangleIcon, iconStyle: "text-amber-600" },
};

interface ToastBodyArgs {
  variant: ToastVariant;
  title: string;
  description?: string;
  closeToast?: () => void;
}

// Sadržaj jedne obavijesti: ikona, naslov, opis i gumb zatvaranja
export function ToastBody({
  variant,
  title,
  description,
  closeToast,
}: ToastBodyArgs) {
  const { icon: Icon, iconStyle } = toasts[variant];

  // Omotač je unutar .Toastify__toast-body, pa razmak ide ovdje, ne na kartici
  return (
    <div className="flex w-full items-start gap-3">
      <Icon className={`size-5 shrink-0 ${iconStyle}`} aria-hidden="true" />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-sm font-semibold">{title}</p>
        {description && <p className="text-sm text-slate-600">{description}</p>}
      </div>

      <button
        type="button"
        aria-label="Zatvori obavijest"
        onClick={closeToast}
        className="-m-1 shrink-0 rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
      >
        <XMarkIcon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

// Desktop: gore desno ispod navigacije; mobitel: dolje preko širine (design.md)
export default function Toasts() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      newestOnTop
      icon={false}
      closeButton={false}
      hideProgressBar
      className="fixed inset-x-4 bottom-6 top-auto flex w-auto flex-col gap-3 p-0 sm:inset-x-auto sm:top-20 sm:right-6 sm:bottom-auto sm:w-96"
    />
  );
}
