import { Link } from "react-router";
import { PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import ConfirmDialog from "../components/ConfirmDialog";
import CategoryList from "../components/categories/CategoryList";
import { DUMMY_CATEGORIES, DUMMY_CATEGORY_COUNTS } from "../data/dummy";

export default function Categories() {
  // TODO: dohvat s API-ja; uređivanje i brisanje samo za djelatnika (staff)
  const categories = DUMMY_CATEGORIES;

  // TODO: dijalog za brisanje (true = vidi dizajn)
  const isDeleteOpen = false;
  const deleteError: string | undefined = undefined; // npr. 409: "Kategorija ima povezane zapise."

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Kategorije"
        subtitle="Kategorije vozila za koje autoškola provodi obuku."
      >
        <Link
          to="/categories/new"
          className={`${buttonStyle("primary")} w-full sm:w-auto`}
        >
          <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
          Nova kategorija
        </Link>
      </PageHeader>

      <CategoryList categories={categories} counts={DUMMY_CATEGORY_COUNTS} />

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
          Kategorija <strong className="text-slate-900">B</strong> bit će trajno
          obrisana. Kategorija s kandidatima ili instruktorima ne može se
          obrisati.
        </p>
      </ConfirmDialog>
    </section>
  );
}
