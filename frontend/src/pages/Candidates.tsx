import { useEffect, useState } from "react";
import {
  Link,
  useLoaderData,
  useNavigate,
  useNavigation,
  useSearchParams,
} from "react-router";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import { buttonStyle } from "../components/buttonStyle";
import EmptyState from "../components/EmptyState";
import CandidateFilters from "../components/candidates/CandidateFilters";
import CandidateTable from "../components/candidates/CandidateTable";
import CandidateCardList from "../components/candidates/CandidateCardList";
import Pagination from "../components/table/Pagination";
import PaginationSummary from "../components/table/PaginationSummary";
import type { CandidatesLoaderData } from "../loaders/candidatesLoader";
import type { Candidate } from "../types/Candidate";
import type { TheoryFilter } from "../types/types";
import {
  defaultCandidateSort,
  hasActiveFilters,
  parseCandidateListParams,
} from "../utils/candidateListParams";
import { DUMMY_VIEW } from "../data/dummy";

const SEARCH_DEBOUNCE_MS = 300;

type ParamChanges = Record<string, string | null>;

export default function Candidates() {
  const { candidates, categories, meta } =
    useLoaderData() as CandidatesLoaderData;
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const navigation = useNavigation();

  const params = parseCandidateListParams(searchParams);
  const { sort, size } = params;

  // DUMMY: dolazi iz auth stanja kad se napravi prijava
  const { isGuest } = DUMMY_VIEW;

  const isLoading =
    navigation.state === "loading" &&
    navigation.location.pathname === "/candidates";

  // Vrijednost null briše parametar; promjena filtera vraća na prvu stranicu.
  function updateParams(
    changes: ParamChanges,
    { resetPage = true, replace = false } = {},
  ) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value === null || value === "") next.delete(key);
          else next.set(key, value);
        }
        if (resetPage) next.delete("page");
        return next;
      },
      { replace },
    );
  }

  // ---------- pretraga (debounce) ----------
  // Input ima svoje stanje da tipkanje ne okida zahtjev za svako slovo.
  const [searchInput, setSearchInput] = useState(params.search);
  const [lastPushedSearch, setLastPushedSearch] = useState(params.search);
  const [syncedSearch, setSyncedSearch] = useState(params.search);

  // URL promijenjen izvana (Natrag, Očisti filtre) → osvježi input.
  if (params.search !== syncedSearch) {
    setSyncedSearch(params.search);
    if (params.search !== lastPushedSearch) {
      setSearchInput(params.search);
      setLastPushedSearch(params.search);
    }
  }

  useEffect(() => {
    const value = searchInput.trim();
    if (value === params.search || value === lastPushedSearch) return;

    const timeout = setTimeout(() => {
      setLastPushedSearch(value);
      updateParams({ search: value }, { replace: true });
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput, params.search, lastPushedSearch]);

  // ---------- filteri ----------
  function handleCategoryChange(categoryId: string) {
    updateParams({ category: categoryId });
  }

  function handleTheoryChange(theory: TheoryFilter) {
    updateParams({ theory: theory === "all" ? null : theory });
  }

  function handleClear() {
    setSearchInput("");
    setLastPushedSearch("");
    updateParams({ search: null, category: null, theory: null });
  }

  // ---------- sortiranje ----------
  function setSort(field: string, direction: "asc" | "desc") {
    const isDefault =
      field === defaultCandidateSort.field &&
      direction === defaultCandidateSort.direction;
    updateParams({
      sort: isDefault ? null : field,
      dir: isDefault || direction === "asc" ? null : "desc",
    });
  }

  // klik na zaglavlje: isti stupac mijenja smjer, novi kreće uzlazno
  function handleSort(field: string) {
    if (sort.field === field)
      setSort(field, sort.direction === "asc" ? "desc" : "asc");
    else setSort(field, "asc");
  }

  // ---------- straničenje ----------
  function handlePageChange(page: number) {
    updateParams({ page: page === 1 ? null : String(page) }, { resetPage: false });
  }

  function handlePageSizeChange(pageSize: number) {
    updateParams({ size: String(pageSize) });
  }

  function openCandidate(candidate: Candidate) {
    navigate(`/candidates/${candidate.id}`);
  }

  const pagination = {
    page: meta.page,
    pageSize: size,
    total: meta.total,
    onPageChange: handlePageChange,
    onPageSizeChange: handlePageSizeChange,
  };

  const filtersActive = hasActiveFilters(params);

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Kandidati"
        subtitle="Evidencija upisanih kandidata, njihovih instruktora i statusa propisa."
      >
        {!isGuest && (
          <Link
            to="/candidates/new"
            className={`${buttonStyle("primary")} w-full sm:w-auto`}
          >
            <PlusIcon className="size-4" strokeWidth={2} aria-hidden="true" />
            Novi kandidat
          </Link>
        )}
      </PageHeader>

      <CandidateFilters
        categories={categories}
        search={searchInput}
        categoryId={params.categoryId}
        theory={params.theory}
        sort={sort}
        onSearchChange={setSearchInput}
        onCategoryChange={handleCategoryChange}
        onTheoryChange={handleTheoryChange}
        onSortFieldChange={(field) => setSort(field, sort.direction)}
        onSortDirectionToggle={() =>
          setSort(sort.field, sort.direction === "asc" ? "desc" : "asc")
        }
        onClear={handleClear}
      />

      <div
        aria-busy={isLoading}
        className={`transition-opacity ${isLoading ? "pointer-events-none opacity-60" : ""}`}
      >
        {candidates.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            {filtersActive ? (
              <EmptyState
                icon={MagnifyingGlassIcon}
                title="Nema kandidata za zadane uvjete"
                description="Nijedan kandidat ne odgovara pretrazi ili odabranim filtrima."
              >
                <Button variant="secondary" onClick={handleClear}>
                  <XMarkIcon className="size-4" aria-hidden="true" />
                  Očisti filtre
                </Button>
              </EmptyState>
            ) : (
              <EmptyState
                icon={UserGroupIcon}
                title="Još nema kandidata"
                description="Upisani kandidati prikazat će se ovdje."
              />
            )}
          </div>
        ) : (
          <>
            <CandidateTable
              candidates={candidates}
              sort={sort}
              onSort={handleSort}
              onRowClick={openCandidate}
            >
              <Pagination {...pagination} />
            </CandidateTable>

            <div className="flex flex-col gap-3 lg:hidden">
              <PaginationSummary {...pagination} className="mt-1" />
              <CandidateCardList
                candidates={candidates}
                onCardClick={openCandidate}
              />
              <div className="mt-1">
                <Pagination {...pagination} variant="mobile" />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
