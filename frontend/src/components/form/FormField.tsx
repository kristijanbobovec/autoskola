import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

interface FormFieldArgs {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

// Kontrola unutar polja treba dobiti: id, aria-invalid={!!error},
// aria-describedby={`${id}-error`} / `${id}-hint`.
export default function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  className = "",
  children,
}: FormFieldArgs) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-0.5 text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} className="flex gap-1.5 text-sm text-red-700">
          <ExclamationCircleIcon
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}
