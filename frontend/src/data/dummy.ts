// Privremeni podaci samo za prikaz komponenti. Zamijeniti stvarnim podacima (API / Redux).
import type { Candidate } from "../types/Candidate";
import type { Category } from "../types/Category";
import type { Instructor } from "../types/Instructor";
import type { ListStatus } from "../types/types";
import type { User } from "../types/User";

export const DUMMY_USER: User = {
  firstName: "Marija",
  lastName: "Kovač",
  role: "Administrator",
};

export const DUMMY_CATEGORIES: Array<Category> = [
  { id: 1, code: "AM", name: "Moped" },
  { id: 2, code: "A", name: "Motocikl" },
  { id: 3, code: "B", name: "Osobni automobil" },
  { id: 4, code: "C", name: "Teretni automobil" },
  { id: 5, code: "CE", name: "Teretni automobil s prikolicom" },
  { id: 6, code: "D", name: "Autobus" },
];

const [, catA, catB, catC, catCE] = DUMMY_CATEGORIES;

export const DUMMY_INSTRUCTORS: Array<Instructor> = [
  {
    id: 1,
    firstName: "Tomislav",
    lastName: "Jurić",
    email: "tomislav.juric@autoskola.hr",
    categoryId: 3,
  },
  {
    id: 2,
    firstName: "Petra",
    lastName: "Marić",
    email: "petra.maric@autoskola.hr",
    categoryId: 3,
  },
  {
    id: 3,
    firstName: "Dario",
    lastName: "Perić",
    email: "dario.peric@autoskola.hr",
    categoryId: 4,
  },
];

const [tomislav, petra, dario] = DUMMY_INSTRUCTORS;

function candidate(
  id: number,
  firstName: string,
  lastName: string,
  category: Category,
  instructor: Instructor | undefined,
  enrolledAt: string,
  theoryPassed: boolean,
): Candidate {
  return {
    id,
    firstName,
    lastName,
    candidateNumber: `AK-2026-${String(id).padStart(3, "0")}`,
    dateOfBirth: new Date("2005-05-12"),
    enrolledAt: new Date(enrolledAt),
    theoryPassed,
    categoryId: category.id,
    category,
    instructorId: instructor?.id,
    instructor,
  };
}

export const DUMMY_CANDIDATES: Array<Candidate> = [
  candidate(11, "Ana", "Babić", catB, tomislav, "2026-01-14", true),
  candidate(12, "Luka", "Novak", catB, petra, "2026-01-16", false),
  candidate(13, "Ivan", "Horvat", catB, tomislav, "2026-01-20", true),
  candidate(14, "Ema", "Kovačević", catA, dario, "2026-01-22", true),
  candidate(15, "Marko", "Vuković", catC, dario, "2026-01-27", false),
  candidate(16, "Sara", "Knežević", catB, petra, "2026-02-03", true),
  candidate(17, "Filip", "Matić", catB, undefined, "2026-02-05", false),
  candidate(18, "Lucija", "Pavlović", catB, tomislav, "2026-02-10", true),
  candidate(19, "Josip", "Šarić", catCE, dario, "2026-02-12", true),
  candidate(20, "Mia", "Božić", catB, petra, "2026-02-17", false),
];

// Promijeni `status` / `isGuest` da vidiš ostala stanja zaslona.
export const DUMMY_VIEW: { status: ListStatus; isGuest: boolean } = {
  status: "success",
  isGuest: false,
};
