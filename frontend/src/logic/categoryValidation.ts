import type { Category, CreateCategoryDto } from "../types/Category";

export type CategoryErrors = Partial<Record<keyof CreateCategoryDto, string>>;

const codePattern = /^[A-Z]{1,2}[0-9]?$/;

// Iz polja obrasca (FormData) u objekt za POST /categories
export function categoryFromForm(form: HTMLFormElement): CreateCategoryDto {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();

  return {
    code: text("code").toUpperCase(),
    name: text("name"),
  };
}

// Ista pravila kao na poslužitelju (design.md), da korisnik odmah vidi grešku.
// existing: već učitane kategorije, za provjeru jedinstvene oznake.
export function validateCategory(
  values: CreateCategoryDto,
  existing: Array<Category>,
  ownId?: number,
): CategoryErrors {
  const errors: CategoryErrors = {};

  if (!values.code) {
    errors.code = "Unesite oznaku.";
  } else if (!codePattern.test(values.code)) {
    errors.code = "Oznaka mora biti oblika B, CE ili C1.";
  } else if (existing.some((c) => c.code === values.code && c.id !== ownId)) {
    errors.code = "Kategorija s tom oznakom već postoji.";
  }

  if (!values.name) {
    errors.name = "Unesite naziv.";
  } else if (values.name.length < 2) {
    errors.name = "Unesite najmanje 2 znaka.";
  } else if (values.name.length > 60) {
    errors.name = "Unesite najviše 60 znakova.";
  }

  // makni prazne ključeve
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message),
  ) as CategoryErrors;
}
