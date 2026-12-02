import { Link } from "react-router";
import {
  ArrowLeftIcon,
  DocumentMagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import EmptyState from "./EmptyState";
import { buttonStyle } from "./buttonStyle";

interface RecordNotFoundArgs {
  title: string;
  description?: string;
  backTo: string;
  backLabel: string;
  icon?: React.ComponentType<React.ComponentProps<"svg">>;
}

// Prikaz kad zapis ne postoji (npr. API vrati 404)
export default function RecordNotFound({
  title,
  description = "Zapis je možda obrisan ili je poveznica neispravna.",
  backTo,
  backLabel,
  icon = DocumentMagnifyingGlassIcon,
}: RecordNotFoundArgs) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <EmptyState icon={icon} title={title} description={description}>
        <Link to={backTo} className={buttonStyle("secondary")}>
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
      </EmptyState>
    </div>
  );
}
