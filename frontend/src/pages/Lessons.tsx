import { Link } from "react-router";
import {
  CalendarDaysIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import Alert from "../components/Alert";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import LessonFilters from "../components/lessons/LessonFilters";
import LessonTable from "../components/lessons/LessonTable";
import LessonCardList from "../components/lessons/LessonCardList";
import LessonListSkeleton from "../components/lessons/LessonListSkeleton";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { useAuth } from "../context/AuthContext";
import { useLessonActions } from "../hooks/useLessonActions";
import { useLessonsData } from "../hooks/useLessonsData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  dateFromChanged,
  dateToChanged,
  filtersCleared,
  instructorChanged,
  pageChanged,
  pageSizeChanged,
  sortToggled,
  statusChanged,
} from "../store/lessonsSlice";
import {
  selectHasActiveFilters,
  selectLessonList,
  selectLessonsPage,
} from "../store/lessonsSelectors";
import { selectInstructors } from "../store/instructorsSelectors";

export default function Lessons() {
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  // vožnje mijenja svaki prijavljeni korisnik; gostu su akcije skrivene
  const canEdit = Boolean(user);
  const { complete, cancel } = useLessonActions();

  const list = useAppSelector(selectLessonList);
  const pageResult = useAppSelector(selectLessonsPage);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const instructors = useAppSelector(selectInstructors);
  // dohvaća samo ako podaci još nisu u storeu
  const { status, error, retry } = useLessonsData();

  const pagination = {
    page: pageResult.page,
    pageSize: pageResult.pageSize,
    total: pageResult.total,
    onPageChange: (page: number) => dispatch(pageChanged(page)),
    onPageSizeChange: (pageSize: number) => dispatch(pageSizeChanged(pageSize)),
  };

  const clearFilters = () => dispatch(filtersCleared());

  function renderList() {
    if (status === "loading")
      return <LessonListSkeleton showActions={canEdit} />;

    if (status === "failed") {
      return (
        <Alert variant="error" title="Vožnje se nisu učitale" onRetry={retry}>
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
              title="Nema vožnji za odabrane filtre"
              description="Promijenite filtre ili ih očistite."
            >
              <Button variant="secondary" onClick={clearFilters}>
                <XMarkIcon className="size-4" aria-hidden="true" />
                Očisti filtre
              </Button>
            </EmptyState>
          ) : (
            <EmptyState
              icon={CalendarDaysIcon}
              title="Još nema vožnji"
              description="Zakazane vožnje prikazat će se ovdje."
            >
              {canEdit && (
                <Link to="/lessons/new" className={buttonStyle("primary")}>
                  <PlusIcon className="size-4" aria-hidden="true" />
                  Zakaži vožnju
                </Link>
              )}
            </EmptyState>
          )}
        </div>
      );
    }

    return (
      <>
        <LessonTable
          lessons={pageResult.items}
          sort={list.sort}
          onSort={(field) => dispatch(sortToggled(field))}
          onComplete={complete}
          onCancel={cancel}
          showActions={canEdit}
        >
          <Pagination {...pagination} />
        </LessonTable>

        <div className="flex flex-col gap-3 lg:hidden">
          <PaginationSummary {...pagination} className="mt-1" />
          <LessonCardList
            lessons={pageResult.items}
            onComplete={complete}
            onCancel={cancel}
            showActions={canEdit}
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
        title="Vožnje"
        subtitle="Raspored zakazanih, odrađenih i otkazanih vožnji."
      >
        {/* Akcije za izmjenu vidi samo prijavljeni korisnik */}
        {canEdit && (
          <Link
            to="/lessons/new"
            className={`${buttonStyle("primary")} w-full sm:w-auto`}
          >
            <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
            Zakaži vožnju
          </Link>
        )}
      </PageHeader>

      <LessonFilters
        instructors={instructors}
        status={list.status}
        instructorId={list.instructorId}
        dateFrom={list.dateFrom}
        dateTo={list.dateTo}
        onStatusChange={(value) => dispatch(statusChanged(value))}
        onInstructorChange={(value) => dispatch(instructorChanged(value))}
        onDateFromChange={(value) => dispatch(dateFromChanged(value))}
        onDateToChange={(value) => dispatch(dateToChanged(value))}
        onClear={clearFilters}
      />

      {renderList()}
    </section>
  );
}
