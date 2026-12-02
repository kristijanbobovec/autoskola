import { Link } from "react-router";
import { PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import CandidateFilters from "../components/candidates/CandidateFilters";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { DUMMY_CANDIDATES, DUMMY_CATEGORIES } from "../data/dummy";

// Ostala stanja liste (za kad dodaš dohvat):
//  - učitavanje:   <CandidateListSkeleton />
//  - greška:       <Alert variant="error" title="…" onRetry={…}>…</Alert>
//  - prazno:       <EmptyState icon={UserGroupIcon} title="Još nema kandidata" />
//  - nema rezultata za filtre: <EmptyState icon={MagnifyingGlassIcon} … />
export default function Candidates() {
  // TODO: dohvat s API-ja, filtri, sortiranje, straničenje
  const candidates = DUMMY_CANDIDATES;
  const categories = DUMMY_CATEGORIES;

  const pagination = {
    page: 1,
    pageSize: 10,
    total: 46,
    onPageChange: undefined,
    onPageSizeChange: undefined,
  };

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Kandidati"
        subtitle="Evidencija upisanih kandidata, njihovih instruktora i statusa propisa."
      >
        <Link
          to="/candidates/new"
          className={`${buttonStyle("primary")} w-full sm:w-auto`}
        >
          <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
          Novi kandidat
        </Link>
      </PageHeader>

      <CandidateFilters
        categories={categories}
        search=""
        categoryId=""
        theory="all"
        sort={{ field: "candidateNumber", direction: "asc" }}
      />

      <CandidateTable
        candidates={candidates}
        sort={{ field: "candidateNumber", direction: "asc" }}
      >
        <Pagination {...pagination} />
      </CandidateTable>

      <div className="flex flex-col gap-3 lg:hidden">
        <PaginationSummary {...pagination} className="mt-1" />
        <CandidateCardList candidates={candidates} />
        <div className="mt-1">
          <Pagination {...pagination} variant="mobile" />
        </div>
      </div>
    </section>
  );
}
