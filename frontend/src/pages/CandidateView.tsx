import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import CategoryBadge from "../components/CategoryBadge";
import ConfirmDialog from "../components/ConfirmDialog";
import DetailCard, { type DetailRecord } from "../components/DetailCard";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import CandidateLessons from "../components/candidates/CandidateLessons";
import { useAuth } from "../context/AuthContext";
import { useCandidate } from "../hooks/useCandidate";
import { useAppDispatch } from "../store/hooks";
import { deleteCandidate } from "../store/candidatesSlice";
import { calculateAge, formatDate } from "../logic/formatDate";
import { notify } from "../utils/notify";
import { deletedLessonsText } from "../logic/plural";

const linkStyle = "text-blue-700 hover:underline";

export default function CandidateView() {
  const { id } = useParams();
  const candidateId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, token } = useAuth();

  const { candidate, lessons, summary, status, error, retry } =
    useCandidate(candidateId);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  // Prikaz čeka samo ako kandidat još nije u storeu
  if (!candidate) {
    if (status === "loading")
      return <LoadingState label="Učitavanje kandidata…" />;
    if (status === "failed") {
      return (
        <section className="flex flex-col gap-4 sm:gap-6">
          <BackLink to="/candidates">Kandidati</BackLink>
          <Alert
            variant="error"
            title="Kandidat se nije učitao"
            onRetry={retry}
          >
            {error}
          </Alert>
        </section>
      );
    }
    return (
      <RecordNotFound
        title="Kandidat ne postoji"
        backTo="/candidates"
        backLabel="Natrag na kandidate"
      />
    );
  }

  const { category, instructor } = candidate;
  const name = `${candidate.firstName} ${candidate.lastName}`;

  function closeDeleteDialog() {
    setIsDeleteOpen(false);
    setDeleteError(undefined);
  }

  async function handleDelete() {
    setIsDeleting(true);
    setDeleteError(undefined);
    const result = await dispatch(deleteCandidate({ id: candidateId, token }));
    if (deleteCandidate.fulfilled.match(result)) {
      // kandidat je već maknut iz storea, popis se ne dohvaća ponovno
      notify.success(
        "Kandidat je obrisan.",
        deletedLessonsText(lessons.length),
      );
      navigate("/candidates", { replace: true });
      return;
    }
    setDeleteError(result.payload ?? "Kandidat nije obrisan.");
    setIsDeleting(false);
  }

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
        <Link
          to={`/categories/${category.id}`}
          className="inline-flex items-center gap-2 hover:text-blue-700"
        >
          <CategoryBadge>{category.code}</CategoryBadge>
          {category.name}
        </Link>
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

        {/* Izmjene samo za prijavljenog korisnika (čitanje je javno) */}
        {user && (
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Link
              to={`/candidates/${candidate.id}/edit`}
              className={buttonStyle("secondary")}
            >
              <PencilSquareIcon className="size-4" aria-hidden="true" />
              Uredi
            </Link>
            <Button variant="secondary" onClick={() => setIsDeleteOpen(true)}>
              <TrashIcon className="size-4" aria-hidden="true" />
              Obriši
            </Button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        <DetailCard title="Osobni podaci" items={personal} />
        <DetailCard title="Obuka" items={training} />
      </div>

      <CandidateLessons
        lessons={lessons}
        summary={summary}
        action={
          user && (
            <Link
              to="/lessons/new"
              // obrazac vožnje predodabire kandidata iz state-a rute
              state={{ candidateId: candidate.id }}
              className={buttonStyle("secondary", "sm")}
            >
              <PlusIcon className="size-4" aria-hidden="true" />
              Zakaži vožnju
            </Link>
          )
        }
      />

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati kandidata?"
        confirmLabel="Obriši kandidata"
        loadingLabel="Brisanje…"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={closeDeleteDialog}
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
