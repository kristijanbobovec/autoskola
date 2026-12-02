import type { Candidate } from "./Candidate";
import type { Instructor } from "./Instructor";
import type { LessonStatus, TimeHHmm } from "./types";

export interface Lesson {
  id: number;
  date: string; // GGGG-MM-DD
  startTime: TimeHHmm;
  durationMinutes: number;
  status?: LessonStatus;
  note?: string;
  candidateId: number;
  instructorId: number;
  candidate?: Candidate;
  instructor?: Instructor;
}

export type CreateLessonDto = Omit<Lesson, "id" | "candidate" | "instructor">;
export type UpdateLessonDto = Partial<CreateLessonDto>;
