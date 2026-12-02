import type { Candidate, CreateCandidateDto } from "../types/Candidate";
import { calculateAge } from "./formatDate";

export type CandidateErrors = Partial<Record<keyof CreateCandidateDto, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9 ]{8,16}$/;
const numberPattern = /^AK-\d{4}-\d{3}$/;

// Iz polja obrasca (FormData) u objekt za POST /candidates
export function candidateFromForm(form: HTMLFormElement): CreateCandidateDto {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const instructorId = text("instructorId");

  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    candidateNumber: text("candidateNumber").toUpperCase(),
    dateOfBirth: text("dateOfBirth"),
    email: text("email") || undefined,
    phone: text("phone") || undefined,
    enrolledAt: text("enrolledAt"),
    categoryId: Number(text("categoryId")) || 0,
    instructorId: instructorId ? Number(instructorId) : null,
    theoryPassed: data.get("theoryPassed") === "on",
  };
}

function nameError(value: string, empty: string) {
  if (!value) return empty;
  if (value.length < 2) return "Unesite najmanje 2 znaka.";
  if (value.length > 40) return "Unesite najviše 40 znakova.";
  return undefined;
}

// Ista pravila kao na poslužitelju (design.md), da korisnik odmah vidi grešku.
// existing: već učitani kandidati, za provjeru jedinstvenog broja kandidata.
export function validateCandidate(
  values: CreateCandidateDto,
  existing: Array<Candidate>,
  ownId?: number,
): CandidateErrors {
  const errors: CandidateErrors = {};

  errors.firstName = nameError(values.firstName, "Unesite ime.");
  errors.lastName = nameError(values.lastName, "Unesite prezime.");

  if (!values.candidateNumber) {
    errors.candidateNumber = "Unesite broj kandidata.";
  } else if (!numberPattern.test(values.candidateNumber)) {
    errors.candidateNumber = "Broj kandidata mora biti u obliku AK-2026-001.";
  } else if (
    existing.some(
      (c) => c.candidateNumber === values.candidateNumber && c.id !== ownId,
    )
  ) {
    errors.candidateNumber = "Kandidat s tim brojem već postoji.";
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = "Unesite datum rođenja.";
  } else if (calculateAge(values.dateOfBirth) < 16) {
    errors.dateOfBirth = "Kandidat mora imati najmanje 16 godina.";
  }

  if (!values.enrolledAt) errors.enrolledAt = "Unesite datum upisa.";
  if (!values.categoryId) errors.categoryId = "Odaberite kategoriju.";

  if (values.email && !emailPattern.test(values.email)) {
    errors.email = "Unesite ispravnu adresu e-pošte.";
  }
  if (values.phone && !phonePattern.test(values.phone)) {
    errors.phone = "Unesite ispravan broj telefona.";
  }

  // makni prazne ključeve
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message),
  ) as CandidateErrors;
}

// Prijedlog sljedećeg broja za ovu godinu: AK-2026-047
export function nextCandidateNumber(existing: Array<Candidate>): string {
  const year = new Date().getFullYear();
  const prefix = `AK-${year}-`;
  const highest = existing
    .filter((c) => c.candidateNumber.startsWith(prefix))
    .map((c) => Number(c.candidateNumber.slice(prefix.length)))
    .filter((n) => Number.isFinite(n) && n < 999)
    .reduce((max, n) => Math.max(max, n), 0);
  return `${prefix}${String(highest + 1).padStart(3, "0")}`;
}
