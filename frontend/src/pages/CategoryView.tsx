import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  IdentificationIcon,
  PencilSquareIcon,
  TrashIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import BackLink from "../components/BackLink";
import Button from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import InstructorTable from "../components/instructors/InstructorTable";
import InstructorCardList from "../components/instructors/InstructorCardList";
import { useAuth } from "../context/AuthContext";
import { useCategory } from "../hooks/useCategory";
import { useAppDispatch } from "../store/hooks";
import { deleteCategory } from "../store/categoriesSlice";

export default function CategoryView() {
  const { id } = useParams();
  const categoryId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, token } = useAuth();
  // kategorije mijenja samo djelatnik (design.md)
  const canEdit = user?.role === "staff";

  const { category, candidates, instructors, stats, status, error, retry } =
    useCategory(categoryId);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  // Prikaz čeka samo ako kategorija još nije u storeu
  if (!category) {
    if (status === "loading")
      return <LoadingState label="Učitavanje kategorije…" />;
    if (status === "failed") {
      return (
        <section className="flex flex-col gap-4 sm:gap-6">
          <BackLink to="/categories">Kategorije</BackLink>
          <Alert
            variant="error"
            title="Kategorija se nije učitala"
            onRetry={retry}
          >
            {error}
          </Alert>
        </section>
      );
    }
    return (
      <RecordNotFound
        title="Kategorija ne postoji"
        backTo="/categories"
        backLabel="Natrag na kategorije"
      />
    );
  }

  function closeDeleteDialog() {
    setIsDeleteOpen(false);
    setDeleteError(undefined);
  }

  async function handleDelete() {
    setIsDeleting(true);
    setDeleteError(undefined);
    const result = await dispatch(deleteCategory({ id: categoryId, token }));
    if (deleteCategory.fulfilled.match(result)) {
      // kategorija je već maknuta iz storea, popis se ne dohvaća ponovno
      navigate("/categories", { replace: true });
      return;
    }
    // najčešće 409: kategorija ima kandidate ili instruktore
    setDeleteError(result.payload ?? "Kategorija nije obrisana.");
    setIsDeleting(false);
  }

  const summary = [
    { label: "Kandidata", value: stats.candidates },
    { label: "Instruktora", value: stats.instructors },
    { label: "Položeni propisi", value: stats.theoryPassed },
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

        {/* Izmjene samo za djelatnika (čitanje je javno) */}
        {canEdit && (
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Link
              to={`/categories/${category.id}/edit`}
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
            <InstructorTable
              instructors={instructors}
              onRowClick={(instructor) =>
                navigate(`/instructors/${instructor.id}`)
              }
            />
            <InstructorCardList
              instructors={instructors}
              onCardClick={(instructor) =>
                navigate(`/instructors/${instructor.id}`)
              }
            />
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
            <CandidateTable
              candidates={candidates}
              onRowClick={(candidate) =>
                navigate(`/candidates/${candidate.id}`)
              }
            />
            <CandidateCardList
              candidates={candidates}
              onCardClick={(candidate) =>
                navigate(`/candidates/${candidate.id}`)
              }
            />
          </>
        )}
      </div>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Obrisati kategoriju?"
        confirmLabel="Obriši kategoriju"
        loadingLabel="Brisanje…"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={closeDeleteDialog}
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
