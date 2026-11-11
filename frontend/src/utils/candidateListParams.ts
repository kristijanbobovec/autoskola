import { candidateSortFields, pageSizeOptions } from "../config/config";
import type { SortState, TheoryFilter } from "../types/types";

// Stanje liste kandidata živi u URL-u:
// /candidates?search=horvat&category=3&theory=passed&sort=lastName&dir=desc&page=2&size=20
export interface CandidateListParams {
  search: string;
  categoryId: string;
  theory: TheoryFilter;
  sort: SortState;
  page: number;
  size: number;
}

export const defaultCandidateSort: SortState = {
  field: "candidateNumber",
  direction: "asc",
};

const theoryValues: Array<TheoryFilter> = ["all", "passed", "notPassed"];

export function parseCandidateListParams(
  params: URLSearchParams,
): CandidateListParams {
  const sortField = params.get("sort");
  const theory = params.get("theory") as TheoryFilter | null;
  const page = Number(params.get("page"));
  const size = Number(params.get("size"));

  return {
    search: params.get("search") ?? "",
    categoryId: params.get("category") ?? "",
    theory: theory && theoryValues.includes(theory) ? theory : "all",
    sort: candidateSortFields.some((f) => f.field === sortField)
      ? {
          field: sortField!,
          direction: params.get("dir") === "desc" ? "desc" : "asc",
        }
      : defaultCandidateSort,
    page: Number.isInteger(page) && page > 0 ? page : 1,
    size: pageSizeOptions.includes(size) ? size : pageSizeOptions[0],
  };
}

export function hasActiveFilters({
  search,
  categoryId,
  theory,
}: CandidateListParams) {
  return search.trim() !== "" || categoryId !== "" || theory !== "all";
}
