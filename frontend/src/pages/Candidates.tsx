import {useAppDispatch, useAppSelector} from "../store/hooks.ts";
import {Link, useNavigate} from "react-router";
import {useAuth} from "../context/AuthContext.tsx";
import {
    selectCandidateList,
    selectCandidatesPage,
    selectHasActiveFilters,
} from "../store/candidatesSelectors.ts";
import {useCandidatesData} from "../hooks/useCandidatesData.ts";
import {
    categoryChanged,
    filtersCleared,
    pageChanged,
    pageSizeChanged,
    searchChanged,
    sortDirectionToggled,
    sortFieldChanged,
    sortToggled,
    theoryChanged,
} from "../store/candidatesSlice.ts";
import PageHeader from "../components/PageHeader.tsx";
import CandidateFilters from "../components/candidates/CandidateFilters.tsx";
import CandidateListSkeleton from "../components/candidates/CandidateListSkeleton.tsx";
import Alert from "../components/Alert.tsx";
import EmptyState from "../components/EmptyState.tsx";
import {MagnifyingGlassIcon, PlusIcon, UserGroupIcon, XMarkIcon} from "@heroicons/react/24/outline";
import Button from "../components/Button.tsx";
import {buttonStyle} from "../components/buttonStyle.ts";
import CandidateTable from "../components/candidates/CandidateTable.tsx";
import Pagination from "../components/table/Pagination.tsx";
import PaginationSummary from "../components/table/PaginationSummary.tsx";
import CandidateCardList from "../components/candidates/CandidateCardList.tsx";

export default function Candidates() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAuth();
    const canEdit = Boolean(user);

    const list = useAppSelector(selectCandidateList);
    const pageResult = useAppSelector(selectCandidatesPage);
    const hasActiveFilters = useAppSelector(selectHasActiveFilters);
    const categories = useAppSelector((state) => state.categories.items)

    const {status, error, retry } = useCandidatesData();

    const pagination = {
        page: pageResult.page,
        pageSize: pageResult.pageSize,
        total: pageResult.total,
        onPageChange: (page: number) => dispatch(pageChanged(page)),
        onPageSizeChange: (pageSize: number) => dispatch(pageSizeChanged(pageSize)),
    };

    const clearFilters = () => dispatch(filtersCleared());

    function renderList() {
        if (status === "loading") return <CandidateListSkeleton/>;

        if (status === "failed") {
            return (
                <Alert variant="error" title="Kandidati se nisu učitali" onRetry={retry}>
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
                                <XMarkIcon className="size-4" aria-hidden="true"/>
                                Očisti filtre
                            </Button>
                        </EmptyState>
                    ) : (
                        <EmptyState
                            icon={UserGroupIcon}
                            title="Još nema kandidata"
                            description="Upisani kandidati prikazat će se ovdje."
                        >
                            {canEdit && (
                                <Link to="/candidates/new" className={buttonStyle("primary")}>
                                    <PlusIcon className="size-4" aria-hidden="true"/>
                                    Novi kandidat
                                </Link>
                            )}
                        </EmptyState>
                    )}
                </div>
            );
        }

        return (
            <>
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
                {/* Akcije za izmjenu vidi samo prijavljeni korisnik */}
                {canEdit && (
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
