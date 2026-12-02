import { Link } from "react-router";
import {
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import CategoryBadge from "../components/CategoryBadge";
import ConfirmDialog from "../components/ConfirmDialog";
import DetailCard, { type DetailRecord } from "../components/DetailCard";
import CandidateLessons from "../components/candidates/CandidateLessons";
import {
  DUMMY_CANDIDATES,
  DUMMY_CANDIDATE_LESSONS,
  DUMMY_LESSON_SUMMARY,
} from "../data/dummy";
import { calculateAge, formatDate } from "../utils/formatDate";

const linkStyle = "text-blue-700 hover:underline";

// Ako kandidat ne postoji:
// <RecordNotFound title="Kandidat ne postoji" backTo="/candidates" backLabel="Natrag na kandidate" />
export default function CandidateView() {
  // TODO: dohvatiti kandidata prema :id iz URL-a
  const candidate = DUMMY_CANDIDATES[0];
  const lessons = DUMMY_CANDIDATE_LESSONS;
  const summary = DUMMY_LESSON_SUMMARY;

  // TODO: otvaranje/zatvaranje dijaloga i brisanje (true = vidi dizajn dijaloga)
  const isDeleteOpen = false;

  const { category, instructor } = candidate;
  const name = `${candidate.firstName} ${candidate.lastName}`;

  const personal: Array<DetailRecord> = [
    {
      label: "Datum rođenja",
      value: (
        <span className="tabular-nums">
          {formatDate(candidate.dateOfBirth)}{" "}
          <span className="text-slate-500">
            ({calculateAge(candidate.dateOfBirth)} god.)
          </span>
        </span>
      ),
    },
    {
      label: "E-pošta",
      value: candidate.email ? (
        <a href={`mailto:${candidate.email}`} className={linkStyle}>
          {candidate.email}
        </a>
      ) : (
        "—"
      ),
    },
    {
      label: "Telefon",
      value: candidate.phone ? (
        <a
          href={`tel:${candidate.phone}`}
          className={`${linkStyle} tabular-nums`}
        >
          {candidate.phone}
        </a>
      ) : (
        "—"
      ),
    },
  ];

  const training: Array<DetailRecord> = [
    {
      label: "Kategorija",
      value: category ? (
        <span className="inline-flex items-center gap-2">
          <CategoryBadge>{category.code}</CategoryBadge>
          {category.name}
        </span>
      ) : (
        "—"
      ),
    },
    {
      label: "Instruktor",
      value: instructor ? (
        <span className="flex flex-col">
          <Link to={`/instructors/${instructor.id}`} className={linkStyle}>
            {instructor.firstName} {instructor.lastName}
          </Link>
          <span className="text-sm text-slate-500">{instructor.email}</span>
        </span>
      ) : (
        <span className="text-slate-500">Nije dodijeljen</span>
      ),
    },
    {
      label: "Datum upisa",
      value: (
        <span className="tabular-nums">{formatDate(candidate.enrolledAt)}</span>
      ),
    },
    {
      label: "Propisi",
      value: <Badge status={candidate.theoryPassed ? "passed" : "notPassed"} />,
    },
  ];

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <BackLink to="/candidates">Kandidati</BackLink>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar
            firstName={candidate.firstName}
            lastName={candidate.lastName}
            size="lg"
          />
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {name}
            </h1>
            <p className="text-sm text-slate-600 tabular-nums">
              {candidate.candidateNumber}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Link
            to={`/candidates/${candidate.id}/edit`}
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
        <DetailCard title="Osobni podaci" items={personal} />
        <DetailCard title="Obuka" items={training} />
      </div>

      <CandidateLessons
        lessons={lessons}
        summary={summary}
        action={
          <Link to="/lessons/new" className={buttonStyle("secondary", "sm")}>
            <PlusIcon className="size-4" aria-hidden="true" />
            Zakaži vožnju
          </Link>
        }
      />

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati kandidata?"
        confirmLabel="Obriši kandidata"
        loadingLabel="Brisanje…"
        onConfirm={() => {}}
        onClose={() => {}}
      >
        <p>
          Kandidat <strong className="text-slate-900">{name}</strong> (
          {candidate.candidateNumber}) bit će trajno obrisan zajedno sa svim
          vožnjama (<strong className="text-slate-900">{lessons.length}</strong>
          ). Ova se radnja ne može poništiti.
        </p>
      </ConfirmDialog>
    </section>
  );
}
