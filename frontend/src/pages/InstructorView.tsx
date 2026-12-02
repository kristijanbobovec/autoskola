import { Link } from "react-router";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Avatar from "../components/Avatar";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import CategoryBadge from "../components/CategoryBadge";
import ConfirmDialog from "../components/ConfirmDialog";
import DetailCard, { type DetailRecord } from "../components/DetailCard";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import LessonTable from "../components/lessons/LessonTable";
import LessonCardList from "../components/lessons/LessonCardList";
import {
  DUMMY_CANDIDATES,
  DUMMY_INSTRUCTORS,
  DUMMY_LESSONS,
} from "../data/dummy";

const linkStyle = "text-blue-700 hover:underline";

// Ako instruktor ne postoji:
// <RecordNotFound title="Instruktor ne postoji" backTo="/instructors" backLabel="Natrag na instruktore" />
export default function InstructorView() {
  // TODO: dohvatiti instruktora prema :id, njegove kandidate i vožnje
  const instructor = DUMMY_INSTRUCTORS[0];
  const candidates = DUMMY_CANDIDATES.slice(0, 3);
  const lessons = DUMMY_LESSONS.slice(0, 4);

  // TODO: dijalog za brisanje (true = vidi dizajn)
  const isDeleteOpen = false;
  // Primjer poruke kad API vrati 409:
  const deleteError: string | undefined = undefined;

  const name = `${instructor.firstName} ${instructor.lastName}`;

  const details: Array<DetailRecord> = [
    {
      label: "Kategorija",
      value: instructor.category ? (
        <span className="inline-flex items-center gap-2">
          <CategoryBadge>{instructor.category.code}</CategoryBadge>
          {instructor.category.name}
        </span>
      ) : (
        "—"
      ),
    },
    {
      label: "E-pošta",
      value: (
        <a href={`mailto:${instructor.email}`} className={linkStyle}>
          {instructor.email}
        </a>
      ),
    },
    {
      label: "Telefon",
      value: instructor.phone ? (
        <a
          href={`tel:${instructor.phone}`}
          className={`${linkStyle} tabular-nums`}
        >
          {instructor.phone}
        </a>
      ) : (
        "—"
      ),
    },
  ];

  const stats = [
    { label: "Kandidata", value: candidates.length },
    { label: "Zakazanih vožnji", value: 2 },
    { label: "Odrađenih vožnji", value: 14 },
  ];

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <BackLink to="/instructors">Instruktori</BackLink>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar
            firstName={instructor.firstName}
            lastName={instructor.lastName}
            size="lg"
          />
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {name}
            </h1>
            <p className="text-sm text-slate-600">Instruktor vožnje</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Link
            to={`/instructors/${instructor.id}/edit`}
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

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        <DetailCard title="Kontakt i kategorija" items={details} />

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
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Kandidati</h2>
        <CandidateTable candidates={candidates} />
        <CandidateCardList candidates={candidates} />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Vožnje</h2>
        <LessonTable lessons={lessons} />
        <LessonCardList lessons={lessons} />
      </div>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati instruktora?"
        confirmLabel="Obriši instruktora"
        loadingLabel="Brisanje…"
        error={deleteError}
        onConfirm={() => {}}
        onClose={() => {}}
      >
        <p>
          Instruktor <strong className="text-slate-900">{name}</strong> bit će
          trajno obrisan. Instruktor s kandidatima ili vožnjama ne može se
          obrisati.
        </p>
      </ConfirmDialog>
    </section>
  );
}
