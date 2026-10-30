// Autoškola — candidates, instructors, driving lessons and vehicle categories.
import { notInPast, statusFlow, minutes } from "./src/rules.js";

const LESSON_STATUS = { scheduled: "zakazana", completed: "održana", cancelled: "otkazana" };

const yearsBetween = (from, to) => {
  const a = new Date(`${from}T00:00:00Z`);
  const b = new Date(`${to}T00:00:00Z`);
  let years = b.getUTCFullYear() - a.getUTCFullYear();
  const m = b.getUTCMonth() - a.getUTCMonth();
  if (m < 0 || (m === 0 && b.getUTCDate() < a.getUTCDate())) years--;
  return years;
};

const minimumAge = (r, ctx) =>
  r.dateOfBirth && yearsBetween(r.dateOfBirth, ctx.today) < 16
    ? { dateOfBirth: "Kandidat mora imati najmanje 16 godina." }
    : null;

const withinWorkingHours = (r) => {
  const start = minutes(r.startTime);
  return start < 7 * 60 || start + r.durationMinutes > 20 * 60
    ? { startTime: "Vožnje se održavaju između 7 i 20 sati." }
    : null;
};

// The same instructor or the same candidate cannot have two lessons at the same time.
const noOverlap = (r, ctx) => {
  if (r.status === "cancelled") return null;
  const start = minutes(r.startTime);
  const end = start + r.durationMinutes;
  const others = ctx.db
    .all("lessons")
    .filter((o) => String(o.id) !== String(ctx.id) && o.status !== "cancelled" && o.date === r.date)
    .filter((o) => minutes(o.startTime) < end && start < minutes(o.startTime) + o.durationMinutes);
  if (others.some((o) => o.instructorId === r.instructorId)) {
    return { startTime: "Instruktor u tom terminu već ima vožnju." };
  }
  if (others.some((o) => o.candidateId === r.candidateId)) {
    return { startTime: "Kandidat u tom terminu već ima vožnju." };
  }
  return null;
};

export default {
  name: "Autoškola",
  defaults: { port: 4100, requireAuth: true },
  staffRole: "staff",
  defaultRole: "user",
  resources: {
    categories: {
      fields: {
        code: { type: "string", required: true, pattern: "^[A-Z]{1,2}[0-9]?$", unique: true,
          messages: { required: "Unesite oznaku kategorije.", pattern: "Oznaka kategorije mora biti npr. A, B ili CE.",
            unique: "Kategorija s tom oznakom već postoji." } },
        name: { type: "string", required: true, minLength: 2, maxLength: 60, messages: { required: "Unesite naziv kategorije." } },
      },
      permissions: { read: "public", create: "staff", update: "staff", delete: "staff" },
    },
    instructors: {
      fields: {
        firstName: { type: "string", required: true, minLength: 2, maxLength: 40, messages: { required: "Unesite ime." } },
        lastName: { type: "string", required: true, minLength: 2, maxLength: 40, messages: { required: "Unesite prezime." } },
        email: { type: "string", required: true, pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", unique: true,
          messages: { required: "Unesite adresu e-pošte.", pattern: "Unesite ispravnu adresu e-pošte.",
            unique: "Instruktor s tom adresom već postoji." } },
        phone: { type: "string", pattern: "^\\+?[0-9 ]{8,16}$", messages: { pattern: "Unesite ispravan broj telefona." } },
        categoryId: { type: "ref", to: "categories", required: true,
          restrictMessage: "Kategorija ima instruktore ili kandidate i ne može se obrisati.",
          messages: { required: "Odaberite kategoriju.", ref: "Odabrana kategorija ne postoji." } },
      },
      permissions: { read: "public", create: "staff", update: "staff", delete: "staff" },
    },
    candidates: {
      fields: {
        firstName: { type: "string", required: true, minLength: 2, maxLength: 40, messages: { required: "Unesite ime." } },
        lastName: { type: "string", required: true, minLength: 2, maxLength: 40, messages: { required: "Unesite prezime." } },
        candidateNumber: { type: "string", required: true, pattern: "^AK-\\d{4}-\\d{3}$", unique: true,
          messages: { required: "Unesite broj kandidata.", pattern: "Broj kandidata mora biti u obliku AK-2026-001.",
            unique: "Kandidat s tim brojem već postoji." } },
        categoryId: { type: "ref", to: "categories", required: true,
          restrictMessage: "Kategorija ima instruktore ili kandidate i ne može se obrisati.",
          messages: { required: "Odaberite kategoriju.", ref: "Odabrana kategorija ne postoji." } },
        instructorId: { type: "ref", to: "instructors",
          restrictMessage: "Instruktor ima dodijeljene kandidate ili vožnje i ne može se obrisati.",
          messages: { ref: "Odabrani instruktor ne postoji." } },
        dateOfBirth: { type: "date", required: true, messages: { required: "Unesite datum rođenja." } },
        email: { type: "string", pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", messages: { pattern: "Unesite ispravnu adresu e-pošte." } },
        phone: { type: "string", pattern: "^\\+?[0-9 ]{8,16}$", messages: { pattern: "Unesite ispravan broj telefona." } },
        enrolledAt: { type: "date", required: true, messages: { required: "Unesite datum upisa." } },
        theoryPassed: { type: "boolean", default: false },
      },
      rules: [minimumAge],
      permissions: { read: "public", create: "user", update: "user", delete: "user" },
    },
    lessons: {
      fields: {
        candidateId: { type: "ref", to: "candidates", required: true, onDelete: "cascade",
          messages: { required: "Odaberite kandidata.", ref: "Odabrani kandidat ne postoji." } },
        instructorId: { type: "ref", to: "instructors", required: true,
          restrictMessage: "Instruktor ima dodijeljene kandidate ili vožnje i ne može se obrisati.",
          messages: { required: "Odaberite instruktora.", ref: "Odabrani instruktor ne postoji." } },
        date: { type: "date", required: true, messages: { required: "Unesite datum vožnje." } },
        startTime: { type: "time", required: true, messages: { required: "Unesite vrijeme početka." } },
        durationMinutes: { type: "number", required: true, enum: [45, 90],
          messages: { required: "Odaberite trajanje.", enum: "Vožnja traje 45 ili 90 minuta." } },
        status: { type: "string", enum: Object.keys(LESSON_STATUS), default: "scheduled" },
        note: { type: "string", maxLength: 300 },
      },
      rules: [
        notInPast("date", "Vožnja se ne može zakazati u prošlosti."),
        withinWorkingHours,
        statusFlow("status", { scheduled: ["completed", "cancelled"] }, LESSON_STATUS, "scheduled"),
        noOverlap,
      ],
      permissions: { read: "public", create: "user", update: "user", delete: "user" },
    },
  },
};
