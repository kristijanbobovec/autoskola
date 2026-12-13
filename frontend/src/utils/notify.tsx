import { toast } from "react-toastify";
import { ToastBody, type ToastVariant } from "../components/Toasts";

// Kartica obavijesti; pogreške dobivaju crveni rub (design.md)
function toastStyle(variant: ToastVariant) {
  const border = variant === "error" ? "border-red-200" : "border-slate-200";
  // mb-0: razmak među obavijestima radi gap na spremniku
  return `mb-0 w-full rounded-lg border ${border} bg-white p-4 text-slate-900 shadow-lg`;
}

function show(variant: ToastVariant, title: string, description?: string) {
  return toast(
    ({ closeToast }) => (
      <ToastBody
        variant={variant}
        title={title}
        description={description}
        closeToast={closeToast}
      />
    ),
    {
      className: toastStyle(variant),
      // uspjeh se čita usput, pogreška prekida čitanje (design.md)
      role: variant === "success" ? "status" : "alert",
    },
  );
}

// Kratke obavijesti o ishodu radnje; pogreške uz polja i dalje idu u obrazac
export const notify = {
  success: (title: string, description?: string) =>
    show("success", title, description),
  error: (title: string, description?: string) =>
    show("error", title, description),
  info: (title: string, description?: string) =>
    show("info", title, description),
  warning: (title: string, description?: string) =>
    show("warning", title, description),
};
