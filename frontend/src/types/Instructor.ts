import type { Category } from "./Category";

export interface Instructor {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  categoryId: number;
  category?: Category;
}

export type CreateInstructorDto = Omit<Instructor, "id" | "category">;
export type UpdateInstructorDto = Partial<CreateInstructorDto>;
