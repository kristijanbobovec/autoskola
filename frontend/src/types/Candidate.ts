import type { Category } from "./Category";
import type { Entity } from "./Entity";
import type { Instructor } from "./Instructor";

export interface Candidate extends Entity {
  id: number;
  firstName: string;
  lastName: string;
  candidateNumber: string;
  dateOfBirth: string; // GGGG-MM-DD
  email?: string;
  phone?: string;
  enrolledAt: string; // GGGG-MM-DD
  theoryPassed: boolean;
  categoryId: number;
  category?: Category;
  instructorId?: number;
  instructor?: Instructor;
}

export type CreateCandidateDto = Omit<
  Candidate,
  "id" | "instructor" | "category" | "instructorId"
> & {
  instructorId: number | null; // null = bez instruktora
};

export type UpdateCandidateDto = Partial<CreateCandidateDto>;
