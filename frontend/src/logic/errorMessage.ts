import { ApiError } from "../services/ApiClient";

// Poruka za korisnika. ApiClient je već razvrstao pogreške po vrsti
// (nedostupan poslužitelj, 401, 5xx), pa ovdje ostaje samo zaštita
// za pogreške koje nisu došle iz servisnog sloja.
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Došlo je do neočekivane pogreške. Pokušajte ponovno.";
}
