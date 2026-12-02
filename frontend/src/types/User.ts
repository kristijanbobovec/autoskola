export type UserRole = "staff" | "user";

// Oblik kakav vraćaju POST /login i GET /me
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export const roleLabels: Record<UserRole, string> = {
  staff: "Djelatnik",
  user: "Korisnik",
};
