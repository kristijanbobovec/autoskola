import { Link } from "react-router";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

interface BackLinkArgs {
  to: string;
  children: React.ReactNode;
}

export default function BackLink({ to, children }: BackLinkArgs) {
  return (
    <Link
      to={to}
      className="inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-slate-600 hover:text-slate-900"
    >
      <ArrowLeftIcon className="size-4" aria-hidden="true" />
      {children}
    </Link>
  );
}
