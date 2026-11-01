export interface Category {
  id: number;
  code: string;
  name: string;
}

export type CreateCategoryDto = Omit<Category, "id">;
export type UpdateCategoryDto = Partial<CreateCategoryDto>;
