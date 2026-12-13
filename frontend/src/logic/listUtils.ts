import type { SortDirection } from "../types/types";

const collator = new Intl.Collator("hr", {
  sensitivity: "base",
  numeric: true,
});

// Za pretragu: mala slova, bez dijakritika ("Kovačević" → "kovacevic")
export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase("hr")
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

export type SortValue = string | number | boolean | null | undefined;

// Usporedba dvije vrijednosti; prazne vrijednosti uvijek idu na kraj
export function compareValues(
  a: SortValue,
  b: SortValue,
  direction: SortDirection,
): number {
  const aEmpty = a === null || a === undefined || a === "";
  const bEmpty = b === null || b === undefined || b === "";
  if (aEmpty || bEmpty) return aEmpty === bEmpty ? 0 : aEmpty ? 1 : -1;

  let result: number;
  if (typeof a === "string" && typeof b === "string") {
    result = collator.compare(a, b);
  } else {
    result = Number(a) - Number(b);
  }
  return direction === "asc" ? result : -result;
}

// Sortira kopiju polja po nizu ključeva (drugi ključ razrješava jednakosti)
export function sortBy<T>(
  items: Array<T>,
  keys: Array<(item: T) => SortValue>,
  direction: SortDirection,
): Array<T> {
  return [...items].sort((a, b) => {
    for (const key of keys) {
      const result = compareValues(key(a), key(b), direction);
      if (result !== 0) return result;
    }
    return 0;
  });
}

export interface PageResult<T> {
  items: Array<T>;
  page: number; // stvarna stranica (ograničena na zadnju)
  pageSize: number;
  total: number;
  totalPages: number;
}

export function paginate<T>(
  items: Array<T>,
  page: number,
  pageSize: number,
): PageResult<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    pageSize,
    total,
    totalPages,
  };
}
