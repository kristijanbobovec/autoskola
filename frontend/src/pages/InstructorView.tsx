import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  CalendarDaysIcon,
  PencilSquareIcon,
  TrashIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Avatar from "../components/Avatar";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import CategoryBadge from "../components/CategoryBadge";
import ConfirmDialog from "../components/ConfirmDialog";
import DetailCard, { type DetailRecord } from "../components/DetailCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import LessonTable from "../components/lessons/LessonTable";
import LessonCardList from "../components/lessons/LessonCardList";
import { useAuth } from "../context/AuthContext";
import { useInstructor } from "../hooks/useInstructor";
import { useLessonActions } from "../hooks/useLessonActions";
import { useAppDispatch } from "../store/hooks";
import { deleteInstructor } from "../store/instructorsSlice";
import { notify } from "../utils/notify";

const linkStyle = "text-blue-700 hover:underline";

export default function InstructorView() {
  const { id } = useParams();
  const instructorId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, token } = useAuth();
  // instruktore mijenja samo djelatnik (design.md)
  const canEdit = user?.role === "staff";

  const { instructor, candidates, lessons, stats, status, error, retry } =
    useInstructor(instructorId);
  // prijelazi statusa na popisu vožnji ovog instruktora
  const { complete: completeLesson, cancel: cancelLesson } = useLessonActions();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  // Prikaz čeka samo ako instruktor još nije u storeu
  if (!instructor) {
    if (status === "loading")
      return <LoadingState label="Učitavanje instruktora…" />;
    if (status === "failed") {
      return (
        <section className="flex flex-col gap-4 sm:gap-6">
          <BackLink to="/instructors">Instruktori</BackLink>
          <Alert
            variant="error"
            title="Instruktor se nije učitao"
            onRetry={retry}
          >
            {error}
          </Alert>
        </section>
      );
    }
    return (
      <RecordNotFound
        title="Instruktor ne postoji"
        backTo="/instructors"
        backLabel="Natrag na instruktore"
      />
    );
  }

  const { category } = instructor;
  const name = `${instructor.firstName} ${instructor.lastName}`;

  function closeDeleteDialog() {
    setIsDeleteOpen(false);
    setDeleteError(undefined);
  }

  async function handleDelete() {
    setIsDeleting(true);
    setDeleteError(undefined);
    const result = await dispatch(
      deleteInstructor({ id: instructorId, token }),
    );
    if (deleteInstructor.fulfilled.match(result)) {
      // instruktor je već maknut iz storea, popis se ne dohvaća ponovno
      notify.success("Instruktor je obrisan.");
      navigate("/instructors", { replace: true });
      return;
    }
    // najčešće 409: instruktor ima kandidate ili vožnje
    setDeleteError(result.payload ?? "Instruktor nije obrisan.");
    setIsDeleting(false);
  }

  const details: Array<DetailRecord> = [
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

  const summary = [
    { label: "Kandidata", value: stats.candidates },
    { label: "Zakazanih vožnji", value: stats.scheduled },
    { label: "Odrađenih vožnji", value: stats.completed },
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

        {/* Izmjene samo za djelatnika (čitanje je javno) */}
        {canEdit && (
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Link
              to={`/instructors/${instructor.id}/edit`}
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
        <DetailCard title="Kontakt i kategorija" items={details} />

        <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <h2 className="border-b border-slate-200 px-4 py-3 text-base font-semibold text-slate-900 sm:px-6">
            Pregled
          </h2>
          <dl className="grid grid-cols-3 divide-x divide-slate-200">
            {summary.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 px-4 py-4 sm:px-6"
              >
                <dt className="text-xs text-slate-500">{item.label}</dt>
                <dd className="text-2xl font-semibold text-slate-900 tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Kandidati</h2>
        {candidates.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <EmptyState
              icon={UserGroupIcon}
              title="Nema dodijeljenih kandidata"
              description="Kandidati dodijeljeni ovom instruktoru prikazat će se ovdje."
            />
          </div>
        ) : (
          <>
            <CandidateTable candidates={candidates} />
            <CandidateCardList candidates={candidates} />
          </>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Vožnje</h2>
        {lessons.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <EmptyState
              icon={CalendarDaysIcon}
              title="Nema vožnji"
              description="Vožnje ovog instruktora prikazat će se ovdje."
            />
          </div>
        ) : (
          <>
            <LessonTable
              lessons={lessons}
              showActions={Boolean(user)}
              onComplete={completeLesson}
              onCancel={cancelLesson}
            />
            <LessonCardList
              lessons={lessons}
              showActions={Boolean(user)}
              onComplete={completeLesson}
              onCancel={cancelLesson}
            />
          </>
        )}
      </div>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati instruktora?"
        confirmLabel="Obriši instruktora"
        loadingLabel="Brisanje…"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={closeDeleteDialog}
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
