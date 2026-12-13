import type { Candidate, CreateCandidateDto } from "../types/Candidate";
import type { Category, CreateCategoryDto } from "../types/Category";
import type { CreateInstructorDto, Instructor } from "../types/Instructor";
import type { CreateLessonDto, Lesson } from "../types/Lesson";
import type { LessonStatus } from "../types/types";
import type { User } from "../types/User";

const API_URL = import.meta.env.VITE_BASE_URL;

export interface AuthResponse {
  token: string;
  user: User;
}

// Događaj na prozoru: svaki 401 s poslanim tokenom znači isteklu sesiju
export const SESSION_EXPIRED_EVENT = "auth:session-expired";

// Greška s API-ja: poruka i (kod 400) greške po poljima
export class ApiError extends Error {
  // 0 = zahtjev nije ni stigao do poslužitelja (pad mreže)
  status: number;
  fields?: Record<string, string>;

  constructor(
    status: number,
    message: string,
    fields?: Record<string, string>,
  ) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

// Poruka za korisnika po vrsti pogreške; tekst poslužitelja ima prednost
// jer je već na hrvatskom i vezan uz konkretno polje ili zapis.
function messageFor(status: number, serverMessage?: string): string {
  if (status === 0) {
    return "Poslužitelj nije dostupan. Provjerite vezu i pokušajte ponovno.";
  }
  if (status >= 500) return "Pogreška na poslužitelju, pokušajte kasnije.";
  if (status === 401) {
    return serverMessage ?? "Prijava je istekla. Prijavite se ponovno.";
  }
  return serverMessage ?? "Došlo je do pogreške. Pokušajte ponovno.";
}

async function request<T>(
  route: string,
  options: { method?: string; body?: unknown; token?: string | null } = {},
): Promise<T> {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${route}`, {
      method,
      headers,
      body:
        options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch (error) {
    // Poslužitelj nije dostupan: tehnički detalj ide u konzolu,
    // a korisnik dobiva razumljivu poruku.
    console.error(`[API] ${method} ${route} — mreža`, error);
    throw new ApiError(0, messageFor(0));
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    console.error(
      `[API] ${method} ${route} — ${response.status} ${response.statusText}`,
      data,
    );
    // Token je poslan, ali ga poslužitelj odbija: sesija je istekla.
    // AuthContext na ovaj događaj odjavljuje korisnika.
    if (response.status === 401 && options.token) {
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
    throw new ApiError(
      response.status,
      messageFor(response.status, data?.message),
      data?.fields,
    );
  }

  return data as T;
}

function sendLoginRequest(email: string, password: string) {
  return request<AuthResponse>("/login", {
    method: "POST",
    body: { email, password },
  });
}

function sendRegisterRequest(name: string, email: string, password: string) {
  return request<AuthResponse>("/register", {
    method: "POST",
    body: { name, email, password },
  });
}

function sendMeRequest(token: string) {
  return request<User>("/me", { token });
}

export { request, sendLoginRequest, sendRegisterRequest, sendMeRequest };

// Cijele kolekcije: filtriranje, sortiranje i straničenje rade se na klijentu
function getCandidates() {
  return request<Array<Candidate>>("/candidates");
}

function getCategories() {
  return request<Array<Category>>("/categories");
}

function getInstructors() {
  return request<Array<Instructor>>("/instructors");
}

function getLessons() {
  return request<Array<Lesson>>("/lessons");
}

function createCandidate(data: CreateCandidateDto, token: string | null) {
  return request<Candidate>("/candidates", {
    method: "POST",
    body: data,
    token,
  });
}

// PUT zamjenjuje cijeli zapis: izostavljena opcionalna polja se brišu
function updateCandidate(
  id: number,
  data: CreateCandidateDto,
  token: string | null,
) {
  return request<Candidate>(`/candidates/${id}`, {
    method: "PUT",
    body: data,
    token,
  });
}

function deleteCandidate(id: number, token: string | null) {
  return request<null>(`/candidates/${id}`, { method: "DELETE", token });
}

export {
  getCandidates,
  getCategories,
  getInstructors,
  getLessons,
  createCandidate,
  updateCandidate,
  deleteCandidate,
};

function createInstructor(data: CreateInstructorDto, token: string | null) {
  return request<Instructor>("/instructors", {
    method: "POST",
    body: data,
    token,
  });
}

// PUT zamjenjuje cijeli zapis: izostavljena opcionalna polja se brišu
function updateInstructor(
  id: number,
  data: CreateInstructorDto,
  token: string | null,
) {
  return request<Instructor>(`/instructors/${id}`, {
    method: "PUT",
    body: data,
    token,
  });
}

// 409 ako instruktor ima kandidate ili vožnje
function deleteInstructor(id: number, token: string | null) {
  return request<null>(`/instructors/${id}`, { method: "DELETE", token });
}

export { createInstructor, updateInstructor, deleteInstructor };

function createCategory(data: CreateCategoryDto, token: string | null) {
  return request<Category>("/categories", {
    method: "POST",
    body: data,
    token,
  });
}

function updateCategory(
  id: number,
  data: CreateCategoryDto,
  token: string | null,
) {
  return request<Category>(`/categories/${id}`, {
    method: "PUT",
    body: data,
    token,
  });
}

// 409 ako kategorija ima kandidate ili instruktore
function deleteCategory(id: number, token: string | null) {
  return request<null>(`/categories/${id}`, { method: "DELETE", token });
}

export { createCategory, updateCategory, deleteCategory };

// Nova vožnja uvijek kreće kao "scheduled", pa se status ne šalje
function createLesson(data: CreateLessonDto, token: string | null) {
  return request<Lesson>("/lessons", { method: "POST", body: data, token });
}

// PUT zamjenjuje cijeli zapis: izostavljena opcionalna polja se brišu
function updateLesson(id: number, data: CreateLessonDto, token: string | null) {
  return request<Lesson>(`/lessons/${id}`, {
    method: "PUT",
    body: data,
    token,
  });
}

// Samo prijelaz statusa (scheduled → completed | cancelled)
function patchLessonStatus(
  id: number,
  status: LessonStatus,
  token: string | null,
) {
  return request<Lesson>(`/lessons/${id}`, {
    method: "PATCH",
    body: { status },
    token,
  });
}

function deleteLesson(id: number, token: string | null) {
  return request<null>(`/lessons/${id}`, { method: "DELETE", token });
}

export { createLesson, updateLesson, patchLessonStatus, deleteLesson };
