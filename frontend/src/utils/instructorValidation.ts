import type { CreateInstructorDto, Instructor } from "../types/Instructor";

export type InstructorErrors = Partial<
  Record<keyof CreateInstructorDto, string>
>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9 ]{8,16}$/;

// Iz polja obrasca (FormData) u objekt za POST /instructors
export function instructorFromForm(form: HTMLFormElement): CreateInstructorDto {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();

  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    email: text("email").toLowerCase(),
    phone: text("phone") || undefined,
    categoryId: Number(text("categoryId")) || 0,
  };
}

function nameError(value: string, empty: string) {
  if (!value) return empty;
  if (value.length < 2) return "Unesite najmanje 2 znaka.";
  if (value.length > 40) return "Unesite najviše 40 znakova.";
  return undefined;
}

// Ista pravila kao na poslužitelju (design.md), da korisnik odmah vidi grešku.
// existing: već učitani instruktori, za provjeru jedinstvene e-pošte.
export function validateInstructor(
  values: CreateInstructorDto,
  existing: Array<Instructor>,
  ownId?: number,
): InstructorErrors {
  const errors: InstructorErrors = {};

  errors.firstName = nameError(values.firstName, "Unesite ime.");
  errors.lastName = nameError(values.lastName, "Unesite prezime.");

  if (!values.email) {
    errors.email = "Unesite adresu e-pošte.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Unesite ispravnu adresu e-pošte.";
  } else if (
    existing.some(
      (i) => i.email.toLowerCase() === values.email && i.id !== ownId,
    )
  ) {
    errors.email = "Instruktor s tom adresom već postoji.";
  }

  if (values.phone && !phonePattern.test(values.phone)) {
    errors.phone = "Unesite ispravan broj telefona.";
  }

  if (!values.categoryId) errors.categoryId = "Odaberite kategoriju.";

  // makni prazne ključeve
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message),
  ) as InstructorErrors;
}
