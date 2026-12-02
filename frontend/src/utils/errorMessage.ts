import { ApiError } from "../services/ApiClient";

// Poruka za korisnika: s API-ja ako postoji, inače općenita (npr. pad mreže)
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Poslužitelj nije dostupan. Provjerite vezu i pokušajte ponovno.";
}
