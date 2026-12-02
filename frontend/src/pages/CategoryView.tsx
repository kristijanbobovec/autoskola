import { Link } from "react-router";
import {
  IdentificationIcon,
  PencilSquareIcon,
  TrashIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import InstructorTable from "../components/instructors/InstructorTable";
import InstructorCardList from "../components/instructors/InstructorCardList";
import {
  DUMMY_CANDIDATES,
  DUMMY_CATEGORIES,
  DUMMY_INSTRUCTORS,
} from "../data/dummy";

// Ako kategorija ne postoji:
// <RecordNotFound title="Kategorija ne postoji" backTo="/categories" backLabel="Natrag na kategorije" />
export default function CategoryView() {
  // TODO: dohvatiti kategoriju prema :id te njezine kandidate i instruktore
  const category = DUMMY_CATEGORIES[1];
  const candidates = DUMMY_CANDIDATES.filter(
    (candidate) => candidate.categoryId === category.id,
  );
  const instructors = DUMMY_INSTRUCTORS.filter(
    (instructor) => instructor.categoryId === category.id,
  );

  // TODO: dijalog za brisanje (true = vidi dizajn)
  const isDeleteOpen = false;
  // Primjer poruke kad API vrati 409:
  const deleteError: string | undefined = undefined;

  const stats = [
    { label: "Kandidata", value: candidates.length },
    { label: "Instruktora", value: instructors.length },
    {
      label: "Položeni propisi",
      value: candidates.filter((candidate) => candidate.theoryPassed).length,
    },
  ];

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <BackLink to="/categories">Kategorije</BackLink>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xl font-bold text-slate-800 ring-1 ring-slate-200 ring-inset">
            {category.code}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {category.name}
            </h1>
            <p className="text-sm text-slate-600">Kategorija {category.code}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Link
            to={`/categories/${category.id}/edit`}
            className={buttonStyle("secondary")}
          >
            <PencilSquareIcon className="size-4" aria-hidden="true" />
            Uredi
          </Link>
          <Button variant="secondary">
            <TrashIcon className="size-4" aria-hidden="true" />
            Obriši
          </Button>
        </div>
      </header>

      <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <h2 className="border-b border-slate-200 px-4 py-3 text-base font-semibold text-slate-900 sm:px-6">
          Pregled
        </h2>
        <dl className="grid grid-cols-3 divide-x divide-slate-200">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 px-4 py-4 sm:px-6"
            >
              <dt className="text-xs text-slate-500">{stat.label}</dt>
              <dd className="text-2xl font-semibold text-slate-900 tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Instruktori</h2>
        {instructors.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <EmptyState
              icon={IdentificationIcon}
              title="Nema instruktora"
              description="Instruktori ove kategorije prikazat će se ovdje."
            />
          </div>
        ) : (
          <>
            <InstructorTable instructors={instructors} />
            <InstructorCardList instructors={instructors} />
          </>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Kandidati</h2>
        {candidates.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <EmptyState
              icon={UserGroupIcon}
              title="Nema kandidata"
              description="Kandidati upisani u ovu kategoriju prikazat će se ovdje."
            />
          </div>
        ) : (
          <>
            <CandidateTable candidates={candidates} />
            <CandidateCardList candidates={candidates} />
          </>
        )}
      </div>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati kategoriju?"
        confirmLabel="Obriši kategoriju"
        loadingLabel="Brisanje…"
        error={deleteError}
        onConfirm={() => {}}
        onClose={() => {}}
      >
        <p>
          Kategorija <strong className="text-slate-900">{category.code}</strong>{" "}
          ({category.name}) bit će trajno obrisana. Kategorija s kandidatima ili
          instruktorima ne može se obrisati.
        </p>
      </ConfirmDialog>
    </section>
  );
}
