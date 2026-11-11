import { type LoaderFunctionArgs } from "react-router";
import { getAllData, type PageMeta } from "../api/apiClient";
import type { Candidate } from "../types/Candidate";
import type { Category } from "../types/Category";
import { parseCandidateListParams } from "../utils/candidateListParams";

export interface CandidatesLoaderData {
  candidates: Array<Candidate>;
  categories: Array<Category>;
  meta: PageMeta;
}

async function candidatesLoader({
  request,
}: LoaderFunctionArgs): Promise<CandidatesLoaderData> {
  const { search, categoryId, theory, sort, page, size } =
    parseCandidateListParams(new URL(request.url).searchParams);

  const [candidatesRes, categoriesRes] = await Promise.all([
    getAllData<Candidate>({
      entity: "candidates",
      search,
      page: { page, size },
      sort: { field: sort.field, dir: sort.direction },
      filters: {
        categoryId,
        theoryPassed: theory === "all" ? undefined : theory === "passed",
      },
      embed: ["category", "instructor"],
    }),
    getAllData<Category>({
      entity: "categories",
      sort: { field: "id", dir: "asc" },
    }),
  ]);

  for (const res of [candidatesRes, categoriesRes]) {
    if (res.error) throw new Response(res.error, { status: res.errorCode });
  }

  return {
    candidates: candidatesRes.data ?? [],
    categories: categoriesRes.data ?? [],
    meta: candidatesRes.meta ?? { page: 1, pages: 1, total: 0 },
  };
}

export default candidatesLoader;
