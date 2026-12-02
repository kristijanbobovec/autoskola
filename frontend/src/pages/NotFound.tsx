import { Link } from "react-router";
import { ArrowLeftIcon, MapIcon } from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";

export default function NotFound() {
  return (
    <main className="flex h-[calc(100dvh-64px)] items-center justify-center px-4">
      <div className="flex max-w-120 flex-col items-center gap-2 text-center">
        <div className="mb-2 flex size-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <MapIcon className="size-8" aria-hidden="true" />
        </div>

        <p className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
          Pogreška 404
        </p>
        <h1 className="text-4xl font-bold tracking-tight">
          Stranica ne postoji
        </h1>
        <p className="text-base/6 text-slate-600">
          Čini se da ste skrenuli s rute. Stranica koju tražite je premještena
          ili nikad nije postojala.
        </p>
        <Link to="/" className={`${buttonStyle("primary")} mt-4`}>
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          Natrag na početnu
        </Link>
      </div>
    </main>
  );
}
