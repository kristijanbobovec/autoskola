import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import CandidateFilters from "../components/candidates/CandidateFilters";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import CandidateListSkeleton from "../components/candidates/CandidateListSkeleton";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  categoryChanged,
  fetchCandidates,
  filtersCleared,
  pageChanged,
  pageSizeChanged,
  searchChanged,
  sortDirectionToggled,
  sortFieldChanged,
  sortToggled,
  theoryChanged,
} from "../store/candidatesSlice";
import { fetchCategories } from "../store/categoriesSlice";
import { fetchInstructors } from "../store/instructorsSlice";
import {
  selectCandidateList,
  selectCandidatesPage,
  selectHasActiveFilters,
} from "../store/candidatesSelectors";

export default function Candidates() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const list = useAppSelector(selectCandidateList);
  const pageResult = useAppSelector(selectCandidatesPage);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const categories = useAppSelector((state) => state.categories.items);
  const status = useAppSelector((state) => state.candidates.status);
  const error = useAppSelector((state) => state.candidates.error);
  const hasLoaded = useAppSelector(
    (state) => state.candidates.items.length > 0,
  );

  function loadData() {
    dispatch(fetchCandidates());
    dispatch(fetchCategories());
    dispatch(fetchInstructors());
  }

  // Pri svakom ulasku osvježi popis (npr. nakon dodavanja kandidata)
  useEffect(() => {
    dispatch(fetchCandidates());
    dispatch(fetchCategories());
    dispatch(fetchInstructors());
  }, [dispatch]);

  const pagination = {
    page: pageResult.page,
    pageSize: pageResult.pageSize,
    total: pageResult.total,
    onPageChange: (page: number) => dispatch(pageChanged(page)),
    onPageSizeChange: (pageSize: number) => dispatch(pageSizeChanged(pageSize)),
  };

  const clearFilters = () => dispatch(filtersCleared());

  function renderList() {
    // skeleton samo pri prvom učitavanju; kasnije ostaju stari podaci
    if (!hasLoaded && (status === "idle" || status === "loading")) {
      return <CandidateListSkeleton />;
    }

    if (status === "failed" && !hasLoaded) {
      return (
        <Alert
          variant="error"
          title="Kandidati se nisu učitali"
          onRetry={loadData}
        >
          {error}
        </Alert>
      );
    }

    if (pageResult.total === 0) {
      return (
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          {hasActiveFilters ? (
            <EmptyState
              icon={MagnifyingGlassIcon}
              title="Nema kandidata za odabrane filtre"
              description="Promijenite pretragu ili očistite filtre."
            >
              <Button variant="secondary" onClick={clearFilters}>
                <XMarkIcon className="size-4" aria-hidden="true" />
                Očisti filtre
              </Button>
            </EmptyState>
          ) : (
            <EmptyState
              icon={UserGroupIcon}
              title="Još nema kandidata"
              description="Upisani kandidati prikazat će se ovdje."
            >
              <Link to="/candidates/new" className={buttonStyle("primary")}>
                <PlusIcon className="size-4" aria-hidden="true" />
                Novi kandidat
              </Link>
            </EmptyState>
          )}
        </div>
      );
    }

    return (
      <>
        {status === "failed" && (
          <Alert variant="error" title="Popis nije osvježen" onRetry={loadData}>
            {error}
          </Alert>
        )}

        <CandidateTable
          candidates={pageResult.items}
          sort={list.sort}
          onSort={(field) => dispatch(sortToggled(field))}
          onRowClick={(candidate) => navigate(`/candidates/${candidate.id}`)}
        >
          <Pagination {...pagination} />
        </CandidateTable>

        <div className="flex flex-col gap-3 lg:hidden">
          <PaginationSummary {...pagination} className="mt-1" />
          <CandidateCardList candidates={pageResult.items} />
          <div className="mt-1">
            <Pagination {...pagination} variant="mobile" />
          </div>
        </div>
      </>
    );
  }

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
        search={list.search}
        categoryId={list.categoryId}
        theory={list.theory}
        sort={list.sort}
        onSearchChange={(search) => dispatch(searchChanged(search))}
        onCategoryChange={(categoryId) => dispatch(categoryChanged(categoryId))}
        onTheoryChange={(theory) => dispatch(theoryChanged(theory))}
        onSortFieldChange={(field) => dispatch(sortFieldChanged(field))}
        onSortDirectionToggle={() => dispatch(sortDirectionToggled())}
        onClear={clearFilters}
      />

      {renderList()}
    </section>
  );
}
