import { useEffect, useRef } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import Alert from "./Alert";
import Button from "./Button";

interface ConfirmDialogArgs {
  open: boolean;
  title: string;
  children?: React.ReactNode;
  confirmLabel: string;
  loadingLabel?: string;
  isLoading?: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
}

// Nativni <dialog>: fokus ostaje unutar dijaloga, Escape ga zatvara.
export default function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  loadingLabel,
  isLoading = false,
  error,
  onConfirm,
  onClose,
}: ConfirmDialogArgs) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      // Escape: ne zatvaraj usred brisanja
      onCancel={(e) => {
        e.preventDefault();
        if (!isLoading) onClose();
      }}
      // klik na pozadinu (izvan sadržaja) zatvara
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="flex flex-col gap-5 p-6">
        <div className="flex gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
            <ExclamationTriangleIcon className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <h2
              id="confirm-dialog-title"
              className="text-base font-semibold text-slate-900"
            >
              {title}
            </h2>
            {children && (
              <div className="text-sm/5 text-slate-600">{children}</div>
            )}
          </div>
        </div>

        {error && <Alert variant="error">{error}</Alert>}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
            autoFocus
          >
            Odustani
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            loading={isLoading}
            loadingText={loadingLabel}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
