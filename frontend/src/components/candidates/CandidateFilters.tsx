import {
  ArrowDownIcon,
  ArrowUpIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Button from "../Button";
import FormField from "../form/FormField";
import Input from "../form/Input";
import Select from "../form/Select";
import { candidateSortFields } from "../../config/config";
import type { Category } from "../../types/Category";
import type { SortState, TheoryFilter } from "../../types/types";

interface CandidateFiltersArgs {
  categories: Array<Category>;
  search?: string;
  categoryId?: string;
  theory?: TheoryFilter;
  sort?: SortState;
  onSearchChange?: (search: string) => void;
  onCategoryChange?: (categoryId: string) => void;
  onTheoryChange?: (theory: TheoryFilter) => void;
  // samo mobitel, na desktopu se sortira klikom na zaglavlje tablice
  onSortFieldChange?: (field: string) => void;
  onSortDirectionToggle?: () => void;
  onClear?: () => void;
}

export default function CandidateFilters({
  categories,
  search,
  categoryId,
  theory,
  sort,
  onSearchChange,
  onCategoryChange,
  onTheoryChange,
  onSortFieldChange,
  onSortDirectionToggle,
  onClear,
}: CandidateFiltersArgs) {
  const isDescending = sort?.direction === "desc";

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-end lg:gap-4">
      <FormField id="candidate-search" label="Pretraga" className="lg:flex-1">
        <Input
          id="candidate-search"
          type="search"
          icon={MagnifyingGlassIcon}
          placeholder="Ime, prezime ili broj kandidata"
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:flex">
        <FormField
          id="candidate-category"
          label="Kategorija"
          className="lg:w-44 xl:w-50"
        >
          <Select
            id="candidate-category"
            value={categoryId}
            onChange={(e) => onCategoryChange?.(e.target.value)}
          >
            <option value="">Sve kategorije</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.code}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          id="candidate-theory"
          label="Propisi"
          className="lg:w-44 xl:w-50"
        >
          <Select
            id="candidate-theory"
            value={theory}
            onChange={(e) => onTheoryChange?.(e.target.value as TheoryFilter)}
          >
            <option value="all">Svi</option>
            <option value="passed">Položeni</option>
            <option value="notPassed">Nepoloženi</option>
          </Select>
        </FormField>
      </div>

      <FormField id="candidate-sort" label="Sortiraj po" className="lg:hidden">
        <div className="flex gap-2">
          <Select
            id="candidate-sort"
            className="flex-1"
            value={sort?.field}
            onChange={(e) => onSortFieldChange?.(e.target.value)}
          >
            {candidateSortFields.map((sortField) => (
              <option key={sortField.field} value={sortField.field}>
                {sortField.label}
              </option>
            ))}
          </Select>

          <Button
            variant="secondary"
            onClick={onSortDirectionToggle}
            aria-label={
              isDescending
                ? "Smjer: silazno. Promijeni u uzlazno"
                : "Smjer: uzlazno. Promijeni u silazno"
            }
            className="shrink-0"
          >
            {isDescending ? (
              <ArrowDownIcon
                className="size-4 text-blue-600"
                strokeWidth={2}
                aria-hidden="true"
              />
            ) : (
              <ArrowUpIcon
                className="size-4 text-blue-600"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
            {isDescending ? "Sil." : "Uzl."}
          </Button>
        </div>
      </FormField>

      <Button variant="ghost" onClick={onClear}>
        <XMarkIcon className="size-4" aria-hidden="true" />
        Očisti filtre
      </Button>
    </div>
  );
}
