import Button from "../components/Button";
import { MapIcon } from "@heroicons/react/24/outline";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-[calc(100dvh-64px)]">
      <div className="flex flex-col items-center text-center gap-2 max-w-120">
        <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <MapIcon className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Pogreška 404
        </p>
        <h1 className="text-4xl font-bold tracking-tight">
          Stranica ne postoji
        </h1>
        <p className="text-base/6 text-slate-600">
          Čini se da ste skrenuli s rute. Stranica koju tražite je premještena
          ili nikad nije postojala.
        </p>
        <Button>
          <span className="w-4">
            <ArrowLeftIcon />
          </span>
          <span>Natrag</span>
        </Button>
      </div>
    </div>
  );
}
