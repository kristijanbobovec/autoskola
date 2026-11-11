import type { Category } from "./Category";
import type { Entity } from "./Entity";
import type { Instructor } from "./Instructor";

export interface Candidate extends Entity {
  id: number;
  firstName: string;
  lastName: string;
  candidateNumber: string;
  dateOfBirth: Date;
  email?: string;
  phone?: string;
  enrolledAt: Date;
  theoryPassed: boolean;
  categoryId: number;
  category?: Category;
  instructorId?: number;
  instructor?: Instructor;
}

export type CreateCandidateDto = Omit<
  Candidate,
  "id" | "instructor" | "category"
>;

export type UpdateCandidateDto = Partial<CreateCandidateDto>;
