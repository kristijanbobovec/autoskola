import type { Category } from "./Category";
import type { Instructor } from "./Instructor";

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  candidateNumber: string;
  dateOfBirth: Date;
  email?: string;
  phone?: string;
  enrolledAt: Date;
  theroyPassed: boolean;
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
