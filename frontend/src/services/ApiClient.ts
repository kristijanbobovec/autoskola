import type { Candidate, CreateCandidateDto } from "../types/Candidate";
import type { Category, CreateCategoryDto } from "../types/Category";
import type { CreateInstructorDto, Instructor } from "../types/Instructor";
import type { Lesson } from "../types/Lesson";
import type { User } from "../types/User";

const API_URL = import.meta.env.VITE_BASE_URL;

export interface AuthResponse {
  token: string;
  user: User;
}

// Greška s API-ja: poruka i (kod 400) greške po poljima
export class ApiError extends Error {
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

async function request<T>(
  route: string,
  options: { method?: string; body?: unknown; token?: string | null } = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  const response = await fetch(`${API_URL}${route}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.message ?? "Došlo je do pogreške. Pokušajte ponovno.",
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
