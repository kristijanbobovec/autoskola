import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import Alert from "../components/Alert";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import CategoryForm from "../components/categories/CategoryForm";
import { useAuth } from "../context/AuthContext";
import { useCategoriesData } from "../hooks/useCategoriesData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createCategory, updateCategory } from "../store/categoriesSlice";
import { selectCategoryById } from "../store/categoriesSelectors";
import {
  categoryFromForm,
  validateCategory,
  type CategoryErrors,
} from "../utils/categoryValidation";

interface CategoryFormPageArgs {
  mode: "create" | "edit";
}

// /categories/new i /categories/:id/edit (obje su staffOnly rute)
export default function CategoryFormPage({ mode }: CategoryFormPageArgs) {
  const { id } = useParams();
  const categoryId = Number(id);
  const isEdit = mode === "edit";

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { token } = useAuth();

  // postojeće kategorije (ne dohvaća ponovno ako su u storeu)
  const { status, error, retry } = useCategoriesData();
  const categories = useAppSelector((state) => state.categories.items);
  const category = useAppSelector((state) =>
    isEdit ? selectCategoryById(state, categoryId) : undefined,
  );

  const [errors, setErrors] = useState<CategoryErrors>({});
  const [message, setMessage] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backTo = isEdit ? `/categories/${categoryId}` : "/categories";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = categoryFromForm(event.currentTarget);
    // kod uređivanja vlastita oznaka nije duplikat
    const validationErrors = validateCategory(
      values,
      categories,
      isEdit ? categoryId : undefined,
    );
    setErrors(validationErrors);
    setMessage(undefined);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    // POST ili PUT; store se ažurira odgovorom, popis se ne dohvaća ponovno
    const result = isEdit
      ? await dispatch(updateCategory({ id: categoryId, data: values, token }))
      : await dispatch(createCategory({ data: values, token }));

    if (
      createCategory.fulfilled.match(result) ||
      updateCategory.fulfilled.match(result)
    ) {
      navigate(`/categories/${result.payload.id}`, { replace: true });
      return;
    }

    setErrors(result.payload?.fields ?? {});
    setMessage(result.payload?.message ?? "Kategorija nije spremljena.");
    setIsSubmitting(false);
  }

  if (isEdit && !category && status === "succeeded") {
    return (
      <RecordNotFound
        title="Kategorija ne postoji"
        backTo="/categories"
        backLabel="Natrag na kategorije"
      />
    );
  }

  function renderForm() {
    if (status === "failed") {
      return (
        <Alert
          variant="error"
          title="Podaci za obrazac nisu učitani"
          onRetry={retry}
        >
          {error}
        </Alert>
      );
    }
    if (status === "loading" || (isEdit && !category)) {
      return <LoadingState />;
    }

    return (
      <CategoryForm
        // novi key kad se promijeni kategorija, da se polja ponovno popune
        key={category?.id ?? "new"}
        category={category}
        message={message}
        errors={errors}
        isSubmitting={isSubmitting}
        cancelTo={backTo}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>
        {isEdit ? category?.name || "Kategorija" : "Kategorije"}
      </BackLink>

      <PageHeader
        title={isEdit ? "Uredi kategoriju" : "Nova kategorija"}
        subtitle={
          isEdit
            ? `Kategorija ${category?.code ?? ""}`.trim()
            : "Polja označena zvjezdicom su obavezna."
        }
      />

      {renderForm()}
    </section>
  );
}
