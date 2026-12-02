import { Link } from "react-router";
import { PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import InstructorFilters from "../components/instructors/InstructorFilters";
import InstructorTable from "../components/instructors/InstructorTable";
import InstructorCardList from "../components/instructors/InstructorCardList";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { DUMMY_CATEGORIES, DUMMY_INSTRUCTORS } from "../data/dummy";

export default function Instructors() {
  // TODO: dohvat s API-ja, filtri, sortiranje, straničenje
  // "Novi instruktor" vidi samo djelatnik (role === "staff")
  const instructors = DUMMY_INSTRUCTORS;

  const pagination = { page: 1, pageSize: 10, total: instructors.length };

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Instruktori"
        subtitle="Instruktori vožnje i kategorije koje poučavaju."
      >
        <Link
          to="/instructors/new"
          className={`${buttonStyle("primary")} w-full sm:w-auto`}
        >
          <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
          Novi instruktor
        </Link>
      </PageHeader>

      <InstructorFilters
        categories={DUMMY_CATEGORIES}
        search=""
        categoryId=""
      />

      <InstructorTable
        instructors={instructors}
        sort={{ field: "lastName", direction: "asc" }}
      >
        <Pagination {...pagination} />
      </InstructorTable>

      <div className="flex flex-col gap-3 lg:hidden">
        <PaginationSummary {...pagination} className="mt-1" />
        <InstructorCardList instructors={instructors} />
        <div className="mt-1">
          <Pagination {...pagination} variant="mobile" />
        </div>
      </div>
    </section>
  );
}
