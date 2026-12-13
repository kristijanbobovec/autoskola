import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  CalendarDaysIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Badge from "../components/Badge";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import CategoryBadge from "../components/CategoryBadge";
import ConfirmDialog from "../components/ConfirmDialog";
import DetailCard, { type DetailRecord } from "../components/DetailCard";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import LessonStatusActions from "../components/lessons/LessonStatusActions";
import { useAuth } from "../context/AuthContext";
import { useLessonActions } from "../hooks/useLessonActions";
import { useLessonsData } from "../hooks/useLessonsData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { deleteLesson } from "../store/lessonsSlice";
import { selectLessonById } from "../store/lessonsSelectors";
import { formatDate } from "../logic/formatDate";
import { formatMinutes, lessonEndTime } from "../logic/lessonTime";
import { notify } from "../utils/notify";

const linkStyle = "text-blue-700 hover:underline";

export default function LessonView() {
  const { id } = useParams();
  const lessonId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, token } = useAuth();
  // vožnje mijenja svaki prijavljeni korisnik (čitanje je javno)
  const canEdit = Boolean(user);
  const { complete, cancel } = useLessonActions();

  const { status: fetchStatus, error, retry } = useLessonsData();
  const lesson = useAppSelector((state) => selectLessonById(state, lessonId));

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  // Prikaz čeka samo ako vožnja još nije u storeu
  if (!lesson) {
    if (fetchStatus === "loading")
      return <LoadingState label="Učitavanje vožnje…" />;
    if (fetchStatus === "failed") {
      return (
        <section className="flex flex-col gap-4 sm:gap-6">
          <BackLink to="/lessons">Vožnje</BackLink>
          <Alert variant="error" title="Vožnja se nije učitala" onRetry={retry}>
            {error}
          </Alert>
        </section>
      );
    }
    return (
      <RecordNotFound
        title="Vožnja ne postoji"
        backTo="/lessons"
        backLabel="Natrag na vožnje"
        icon={CalendarDaysIcon}
      />
    );
  }

  const { candidate, instructor } = lesson;
  const status = lesson.status ?? "scheduled";
  const endTime = lessonEndTime(lesson.startTime, lesson.durationMinutes);
  const category = candidate?.category ?? instructor?.category;

  function closeDeleteDialog() {
    setIsDeleteOpen(false);
    setDeleteError(undefined);
  }

  async function handleDelete() {
    setIsDeleting(true);
    setDeleteError(undefined);
    const result = await dispatch(deleteLesson({ id: lessonId, token }));
    if (deleteLesson.fulfilled.match(result)) {
      // vožnja je već maknuta iz storea, popis se ne dohvaća ponovno
      notify.success("Vožnja je obrisana.");
      navigate("/lessons", { replace: true });
      return;
    }
    setDeleteError(result.payload ?? "Vožnja nije obrisana.");
    setIsDeleting(false);
  }

  const term: Array<DetailRecord> = [
    {
      label: "Datum",
      value: <span className="tabular-nums">{formatDate(lesson.date)}</span>,
    },
    {
      label: "Vrijeme",
      value: (
        <span className="tabular-nums">
          {lesson.startTime}–{endTime}
        </span>
      ),
    },
    {
      label: "Trajanje",
      value: (
        <span className="tabular-nums">
          {formatMinutes(lesson.durationMinutes)}
        </span>
      ),
    },
    { label: "Status", value: <Badge status={status} /> },
    {
      label: "Napomena",
      value: lesson.note ? (
        <span className="whitespace-pre-line">{lesson.note}</span>
      ) : (
        <span className="text-slate-500">Nema napomene</span>
      ),
    },
  ];

  const participants: Array<DetailRecord> = [
    {
      label: "Kandidat",
      value: candidate ? (
        <span className="flex flex-col">
          <Link to={`/candidates/${candidate.id}`} className={linkStyle}>
            {candidate.firstName} {candidate.lastName}
          </Link>
          <span className="text-sm text-slate-500 tabular-nums">
            {candidate.candidateNumber}
          </span>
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
        "—"
      ),
    },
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
  ];

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <BackLink to="/lessons">Vožnje</BackLink>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <CalendarDaysIcon className="size-7" aria-hidden="true" />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
              {formatDate(lesson.date)}
            </h1>
            <p className="flex flex-wrap items-center gap-2 text-sm text-slate-600 tabular-nums">
              {lesson.startTime}–{endTime} · {lesson.durationMinutes} min
              <Badge status={status} />
            </p>
          </div>
        </div>

        {canEdit && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Prijelazi statusa: samo dok je vožnja zakazana */}
            <LessonStatusActions
              lesson={lesson}
              onComplete={complete}
              onCancel={cancel}
            />
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Link
                to={`/lessons/${lesson.id}/edit`}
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
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        <DetailCard title="Termin" items={term} />
        <DetailCard title="Sudionici" items={participants} />
      </div>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati vožnju?"
        confirmLabel="Obriši vožnju"
        loadingLabel="Brisanje…"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={closeDeleteDialog}
      >
        <p>
          Vožnja{" "}
          <strong className="text-slate-900 tabular-nums">
            {formatDate(lesson.date)} u {lesson.startTime}
          </strong>
          {candidate && (
            <>
              {" "}
              (kandidat{" "}
              <strong className="text-slate-900">
                {candidate.firstName} {candidate.lastName}
              </strong>
              )
            </>
          )}{" "}
          bit će trajno obrisana. Ova se radnja ne može poništiti.
        </p>
      </ConfirmDialog>
    </section>
  );
}
