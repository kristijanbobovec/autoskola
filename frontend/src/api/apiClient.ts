import type { Entity } from "../types/Entity";
import type { SortDirection } from "../types/types";

const baseUrl = "http://localhost:4100";

type EntityName = "candidates" | "categories" | "instructors" | "lessons";
type FilterValue = string | number | boolean;

interface PageOptions {
  page: number;
  size: number;
}

interface SortOptions {
  field: string;
  dir: SortDirection;
}

interface getAllDataQuery {
  entity: EntityName;
  page?: PageOptions;
  sort?: SortOptions;
  search?: string | null;
  // točna vrijednost polja, npr. { categoryId: 3, theoryPassed: true }
  filters?: Record<string, FilterValue | undefined>;
  // povezani zapisi, npr. ["category", "instructor"]
  embed?: Array<string>;
}

interface PageMeta {
  page: number;
  pages: number;
  total: number;
}

interface getAllDataResponse<T extends Entity> {
  error?: string;
  errorCode?: number;
  data?: Array<T>;
  // samo kad je zadan `page`
  meta?: PageMeta;
}

interface PaginatedBody<T> {
  prev: number | null;
  pages: number;
  items: number;
  data: Array<T>;
}

// Backend vraća { message } s porukom na hrvatskom.
async function readError(res: Response) {
  try {
    const body = await res.json();
    if (body?.message) return body.message as string;
  } catch {
    // tijelo nije JSON
  }
  return res.statusText || "Greška na poslužitelju.";
}

function buildQuery({
  page,
  sort,
  search,
  filters,
  embed,
}: Omit<getAllDataQuery, "entity">) {
  const params = new URLSearchParams();

  if (page) {
    params.set("_page", String(page.page));
    params.set("_per_page", String(page.size));
  }
  if (sort)
    params.set("_sort", `${sort.dir === "desc" ? "-" : ""}${sort.field}`);
  if (search?.trim()) params.set("q", search.trim());

  for (const [field, value] of Object.entries(filters ?? {})) {
    if (value !== undefined && value !== "") params.set(field, String(value));
  }
  for (const name of embed ?? []) params.append("_embed", name);

  const query = params.toString();
  return query ? `?${query}` : "";
}

async function getAllData<T extends Entity>({
  entity,
  ...options
}: getAllDataQuery): Promise<getAllDataResponse<T>> {
  let res: Response;
  try {
    res = await fetch(`${baseUrl}/${entity}${buildQuery(options)}`);
  } catch {
    return { error: "Poslužitelj nije dostupan.", errorCode: 503 };
  }

  if (!res.ok) return { error: await readError(res), errorCode: res.status };

  if (!options.page) return { data: (await res.json()) as Array<T> };

  const body = (await res.json()) as PaginatedBody<T>;
  return {
    data: body.data,
    meta: {
      // backend sam ograniči stranicu na postojeći raspon
      page: body.prev === null ? 1 : body.prev + 1,
      pages: body.pages,
      total: body.items,
    },
  };
}

export { getAllData };
export type { PageMeta };
