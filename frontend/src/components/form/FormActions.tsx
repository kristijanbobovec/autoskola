import { Link } from "react-router";
import Button from "../Button";
import { buttonStyle } from "../buttonStyle";

interface FormActionsArgs {
  cancelTo: string;
  submitLabel: string;
  isSubmitting?: boolean;
  submittingLabel?: string;
}

// Podnožje obrasca: Odustani + glavni gumb
export default function FormActions({
  cancelTo,
  submitLabel,
  isSubmitting = false,
  submittingLabel = "Spremanje…",
}: FormActionsArgs) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
      <Link to={cancelTo} className={buttonStyle("secondary")}>
        Odustani
      </Link>
      <Button
        type="submit"
        loading={isSubmitting}
        loadingText={submittingLabel}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
