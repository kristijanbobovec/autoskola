import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import CategoryForm from "../components/categories/CategoryForm";
import { DUMMY_CATEGORIES } from "../data/dummy";

interface CategoryFormPageArgs {
  mode: "create" | "edit";
}

// /categories/new i /categories/:id/edit
export default function CategoryFormPage({ mode }: CategoryFormPageArgs) {
  // TODO: kod uređivanja dohvatiti kategoriju prema :id
  const category = mode === "edit" ? DUMMY_CATEGORIES[1] : undefined;

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-4 sm:gap-6">
      <BackLink to="/categories">Kategorije</BackLink>

      <PageHeader
        title={category ? "Uredi kategoriju" : "Nova kategorija"}
        subtitle="Polja označena zvjezdicom su obavezna."
      />

      <CategoryForm category={category} cancelTo="/categories" />
    </section>
  );
}
