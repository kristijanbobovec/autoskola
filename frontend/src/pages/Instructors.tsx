import { Link, useNavigate } from "react-router";
import {
  AcademicCapIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import InstructorFilters from "../components/instructors/InstructorFilters";
import InstructorTable from "../components/instructors/InstructorTable";
import InstructorCardList from "../components/instructors/InstructorCardList";
import InstructorListSkeleton from "../components/instructors/InstructorListSkeleton";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { useAuth } from "../context/AuthContext";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useInstructorsData } from "../hooks/useInstructorsData";
import {
  categoryChanged,
  filtersCleared,
  pageChanged,
  pageSizeChanged,
  searchChanged,
  sortToggled,
} from "../store/instructorsSlice";
import {
  selectHasActiveFilters,
  selectInstructorList,
  selectInstructorsPage,
} from "../store/instructorsSelectors";

export default function Instructors() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  // instruktore mijenja samo djelatnik (design.md)
  const canEdit = user?.role === "staff";

  const list = useAppSelector(selectInstructorList);
  const pageResult = useAppSelector(selectInstructorsPage);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const categories = useAppSelector((state) => state.categories.items);
  // dohvaća samo ako podaci još nisu u storeu
  const { status, error, retry } = useInstructorsData();

  const pagination = {
    page: pageResult.page,
    pageSize: pageResult.pageSize,
    total: pageResult.total,
    onPageChange: (page: number) => dispatch(pageChanged(page)),
    onPageSizeChange: (pageSize: number) => dispatch(pageSizeChanged(pageSize)),
  };

  const clearFilters = () => dispatch(filtersCleared());

  function renderList() {
    if (status === "loading") return <InstructorListSkeleton />;

    if (status === "failed") {
      return (
        <Alert
          variant="error"
          title="Instruktori se nisu učitali"
          onRetry={retry}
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
              title="Nema instruktora za odabrane filtre"
              description="Promijenite pretragu ili očistite filtre."
            >
              <Button variant="secondary" onClick={clearFilters}>
                <XMarkIcon className="size-4" aria-hidden="true" />
                Očisti filtre
              </Button>
            </EmptyState>
          ) : (
            <EmptyState
              icon={AcademicCapIcon}
              title="Još nema instruktora"
              description="Dodani instruktori prikazat će se ovdje."
            >
              {canEdit && (
                <Link to="/instructors/new" className={buttonStyle("primary")}>
                  <PlusIcon className="size-4" aria-hidden="true" />
                  Novi instruktor
                </Link>
              )}
            </EmptyState>
          )}
        </div>
      );
    }

    return (
      <>
        <InstructorTable
          instructors={pageResult.items}
          sort={list.sort}
          onSort={(field) => dispatch(sortToggled(field))}
          onRowClick={(instructor) => navigate(`/instructors/${instructor.id}`)}
        >
          <Pagination {...pagination} />
        </InstructorTable>

        <div className="flex flex-col gap-3 lg:hidden">
          <PaginationSummary {...pagination} className="mt-1" />
          <InstructorCardList
            instructors={pageResult.items}
            onCardClick={(instructor) =>
              navigate(`/instructors/${instructor.id}`)
            }
          />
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
        title="Instruktori"
        subtitle="Instruktori vožnje i kategorije koje poučavaju."
      >
        {/* Akcije za izmjenu vidi samo djelatnik */}
        {canEdit && (
          <Link
            to="/instructors/new"
            className={`${buttonStyle("primary")} w-full sm:w-auto`}
          >
            <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
            Novi instruktor
          </Link>
        )}
      </PageHeader>

      <InstructorFilters
        categories={categories}
        search={list.search}
        categoryId={list.categoryId}
        onSearchChange={(search) => dispatch(searchChanged(search))}
        onCategoryChange={(categoryId) => dispatch(categoryChanged(categoryId))}
        onClear={clearFilters}
      />

      {renderList()}
    </section>
  );
}
