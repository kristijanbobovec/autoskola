import type { CreateLessonDto, Lesson } from "../types/Lesson";
import type { LessonStatus, TimeHHmm } from "../types/types";
import { dateInputValue } from "./formatDate";

export type LessonErrors = Partial<Record<keyof CreateLessonDto, string>>;

const timePattern = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

const OPENS_AT = 7 * 60;
const CLOSES_AT = 20 * 60;

// "14:30" → 870
function minutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// Iz polja obrasca (FormData) u objekt za POST /lessons.
// current: vožnja koja se uređuje — status ostaje njezin ako polja nema.
export function lessonFromForm(
  form: HTMLFormElement,
  current?: Lesson,
): CreateLessonDto {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const status = text("status");

  return {
    candidateId: Number(text("candidateId")) || 0,
    instructorId: Number(text("instructorId")) || 0,
    date: text("date"),
    startTime: text("startTime") as TimeHHmm,
    durationMinutes: Number(text("durationMinutes")) || 0,
    // nova vožnja nema status (poslužitelj postavlja "scheduled")
    status: current ? ((status || current.status) as LessonStatus) : undefined,
    note: text("note") || undefined,
  };
}

// Preklapanje po pravilu poslužitelja: isti dan, presjek intervala,
// otkazane vožnje se ne broje (ni kao nova, ni kao postojeća).
function overlapError(
  values: CreateLessonDto,
  existing: Array<Lesson>,
  ownId?: number,
): string | undefined {
  if (values.status === "cancelled") return undefined;

  const start = minutes(values.startTime);
  const end = start + values.durationMinutes;

  const clashing = existing.filter((lesson) => {
    if (lesson.id === ownId) return false;
    if ((lesson.status ?? "scheduled") === "cancelled") return false;
    if (lesson.date !== values.date) return false;
    const otherStart = minutes(lesson.startTime);
    return otherStart < end && start < otherStart + lesson.durationMinutes;
  });

  if (clashing.some((l) => l.instructorId === values.instructorId)) {
    return "Instruktor u tom terminu već ima vožnju.";
  }
  if (clashing.some((l) => l.candidateId === values.candidateId)) {
    return "Kandidat u tom terminu već ima vožnju.";
  }
  return undefined;
}

// Ista pravila kao na poslužitelju (design.md), da korisnik odmah vidi grešku.
// existing: već učitane vožnje, za provjeru preklapanja termina.
export function validateLesson(
  values: CreateLessonDto,
  existing: Array<Lesson>,
  ownId?: number,
): LessonErrors {
  const errors: LessonErrors = {};
  const isNew = ownId === undefined;

  if (!values.candidateId) errors.candidateId = "Odaberite kandidata.";
  if (!values.instructorId) errors.instructorId = "Odaberite instruktora.";

  if (!values.date) {
    errors.date = "Unesite datum vožnje.";
  } else if (isNew && values.date < dateInputValue(new Date())) {
    // poslužitelj to provjerava samo pri zakazivanju, ne i pri uređivanju
    errors.date = "Vožnja se ne može zakazati u prošlosti.";
  }

  if (![45, 90].includes(values.durationMinutes)) {
    errors.durationMinutes = "Vožnja traje 45 ili 90 minuta.";
  }

  if (!values.startTime) {
    errors.startTime = "Unesite vrijeme početka.";
  } else if (!timePattern.test(values.startTime)) {
    errors.startTime = "Unesite vrijeme u obliku 14:30.";
  } else if (
    minutes(values.startTime) < OPENS_AT ||
    minutes(values.startTime) + values.durationMinutes > CLOSES_AT
  ) {
    errors.startTime = "Vožnje se održavaju između 7 i 20 sati.";
  } else if (values.date && values.candidateId && values.instructorId) {
    errors.startTime = overlapError(values, existing, ownId);
  }

  if (values.note && values.note.length > 300) {
    errors.note = "Napomena može imati najviše 300 znakova.";
  }

  // makni prazne ključeve
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message),
  ) as LessonErrors;
}

// Dopušteni prijelazi: scheduled → completed | cancelled; ostali statusi stoje
export function allowedStatuses(current: LessonStatus): Array<LessonStatus> {
  return current === "scheduled"
    ? ["scheduled", "completed", "cancelled"]
    : [current];
}
