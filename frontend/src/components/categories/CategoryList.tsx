import { Link } from "react-router";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import CategoryBadge from "../CategoryBadge";
import type { Category } from "../../types/Category";

interface CategoryCounts {
  candidates: number;
  instructors: number;
}

interface CategoryListArgs {
  categories: Array<Category>;
  counts?: Record<number, CategoryCounts>;
  // kategorije mijenja samo djelatnik; ostalima su akcije skrivene
  canEdit?: boolean;
  onDelete?: (category: Category) => void;
}

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900";

// Jedan prikaz za sve širine (malo zapisa, pa nema tablice)
export default function CategoryList({
  categories,
  counts = {},
  canEdit = false,
  onDelete,
}: CategoryListArgs) {
  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      {categories.map((category) => {
        const count = counts[category.id];
        return (
          <li
            key={category.id}
            className="flex items-center gap-4 px-4 py-3 sm:px-6"
          >
            <CategoryBadge>{category.code}</CategoryBadge>

            <div className="flex min-w-0 flex-1 flex-col">
              <Link
                to={`/categories/${category.id}`}
                className="truncate font-medium text-slate-900 hover:text-blue-700"
              >
                {category.name}
              </Link>
              {count && (
                <span className="text-sm text-slate-500">
                  {count.candidates} kandidata · {count.instructors} instruktora
                </span>
              )}
            </div>

            {canEdit && (
              <div className="flex shrink-0 items-center gap-1">
                <Link
                  to={`/categories/${category.id}/edit`}
                  aria-label={`Uredi kategoriju ${category.code}`}
                  className={iconButton}
                >
                  <PencilSquareIcon className="size-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  aria-label={`Obriši kategoriju ${category.code}`}
                  onClick={() => onDelete?.(category)}
                  className={`${iconButton} hover:text-red-700`}
                >
                  <TrashIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
