import { Link } from "react-router";
import { PlusIcon } from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import { buttonStyle } from "../components/buttonStyle";
import LessonFilters from "../components/lessons/LessonFilters";
import LessonTable from "../components/lessons/LessonTable";
import LessonCardList from "../components/lessons/LessonCardList";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import { DUMMY_INSTRUCTORS, DUMMY_LESSONS } from "../data/dummy";

export default function Lessons() {
  // TODO: dohvat s API-ja (?_embed=candidate&_embed=instructor), filtri, sortiranje,
  // promjena statusa (PATCH /lessons/:id) preko onComplete / onCancel
  const lessons = DUMMY_LESSONS;

  const pagination = { page: 1, pageSize: 10, total: 130 };

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Vožnje"
        subtitle="Raspored zakazanih, odrađenih i otkazanih vožnji."
      >
        <Link
          to="/lessons/new"
          className={`${buttonStyle("primary")} w-full sm:w-auto`}
        >
          <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
          Zakaži vožnju
        </Link>
      </PageHeader>

      <LessonFilters
        instructors={DUMMY_INSTRUCTORS}
        status=""
        instructorId=""
        dateFrom=""
        dateTo=""
      />

      <LessonTable
        lessons={lessons}
        sort={{ field: "date", direction: "desc" }}
      >
        <Pagination {...pagination} />
      </LessonTable>

      <div className="flex flex-col gap-3 lg:hidden">
        <PaginationSummary {...pagination} className="mt-1" />
        <LessonCardList lessons={lessons} />
        <div className="mt-1">
          <Pagination {...pagination} variant="mobile" />
        </div>
      </div>
    </section>
  );
}
