import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Button from "../Button";
import FormField from "../form/FormField";
import Input from "../form/Input";
import Select from "../form/Select";
import type { Category } from "../../types/Category";

interface InstructorFiltersArgs {
  categories: Array<Category>;
  search?: string;
  categoryId?: string;
  onSearchChange?: (search: string) => void;
  onCategoryChange?: (categoryId: string) => void;
  onClear?: () => void;
}

export default function InstructorFilters({
  categories,
  search,
  categoryId,
  onSearchChange,
  onCategoryChange,
  onClear,
}: InstructorFiltersArgs) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end sm:gap-4">
      <FormField id="instructor-search" label="Pretraga" className="sm:flex-1">
        <Input
          id="instructor-search"
          type="search"
          icon={MagnifyingGlassIcon}
          placeholder="Ime, prezime ili e-pošta"
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </FormField>

      <FormField
        id="instructor-category"
        label="Kategorija"
        className="sm:w-56"
      >
        <Select
          id="instructor-category"
          value={categoryId}
          onChange={(e) => onCategoryChange?.(e.target.value)}
        >
          <option value="">Sve kategorije</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.code} – {category.name}
            </option>
          ))}
        </Select>
      </FormField>

      <Button variant="ghost" onClick={onClear}>
        <XMarkIcon className="size-4" aria-hidden="true" />
        Očisti filtre
      </Button>
    </div>
  );
}
