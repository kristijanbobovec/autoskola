import { useState } from "react";
import { Link } from "react-router";
import { PlusIcon, RectangleStackIcon } from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import CategoryList from "../components/categories/CategoryList";
import { useAuth } from "../context/AuthContext";
import { useCategoriesData } from "../hooks/useCategoriesData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { deleteCategory } from "../store/categoriesSlice";
import {
  selectCategoryCounts,
  selectSortedCategories,
} from "../store/categoriesSelectors";
import type { Category } from "../types/Category";

export default function Categories() {
  const dispatch = useAppDispatch();
  const { user, token } = useAuth();
  // kategorije mijenja samo djelatnik (design.md)
  const canEdit = user?.role === "staff";

  const categories = useAppSelector(selectSortedCategories);
  const counts = useAppSelector(selectCategoryCounts);
  // dohvaća samo ako podaci još nisu u storeu
  const { status, error, retry } = useCategoriesData();

  const [toDelete, setToDelete] = useState<Category>();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  function closeDeleteDialog() {
    setToDelete(undefined);
    setDeleteError(undefined);
  }

  async function handleDelete() {
    if (!toDelete) return;
    setIsDeleting(true);
    setDeleteError(undefined);
    const result = await dispatch(deleteCategory({ id: toDelete.id, token }));
    setIsDeleting(false);
    if (deleteCategory.fulfilled.match(result)) {
      closeDeleteDialog();
      return;
    }
    // najčešće 409: kategorija ima kandidate ili instruktore
    setDeleteError(result.payload ?? "Kategorija nije obrisana.");
  }

  function renderList() {
    if (status === "loading")
      return <LoadingState label="Učitavanje kategorija…" />;

    if (status === "failed") {
      return (
        <Alert
          variant="error"
          title="Kategorije se nisu učitale"
          onRetry={retry}
        >
          {error}
        </Alert>
      );
    }

    if (categories.length === 0) {
      return (
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <EmptyState
            icon={RectangleStackIcon}
            title="Još nema kategorija"
            description="Kategorije vozila prikazat će se ovdje."
          >
            {canEdit && (
              <Link to="/categories/new" className={buttonStyle("primary")}>
                <PlusIcon className="size-4" aria-hidden="true" />
                Nova kategorija
              </Link>
            )}
          </EmptyState>
        </div>
      );
    }

    return (
      <CategoryList
        categories={categories}
        counts={counts}
        canEdit={canEdit}
        onDelete={setToDelete}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Kategorije"
        subtitle="Kategorije vozila za koje autoškola provodi obuku."
      >
        {/* Akcije za izmjenu vidi samo djelatnik */}
        {canEdit && (
          <Link
            to="/categories/new"
            className={`${buttonStyle("primary")} w-full sm:w-auto`}
          >
            <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
            Nova kategorija
          </Link>
        )}
      </PageHeader>

      {renderList()}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Obrisati kategoriju?"
        confirmLabel="Obriši kategoriju"
        loadingLabel="Brisanje…"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={handleDelete}
        onClose={closeDeleteDialog}
      >
        <p>
          Kategorija{" "}
          <strong className="text-slate-900">{toDelete?.code}</strong> (
          {toDelete?.name}) bit će trajno obrisana. Kategorija s kandidatima ili
          instruktorima ne može se obrisati.
        </p>
      </ConfirmDialog>
    </section>
  );
}
