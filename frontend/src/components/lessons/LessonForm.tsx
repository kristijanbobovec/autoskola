import Alert from "../Alert";
import FormField from "../form/FormField";
import FormActions from "../form/FormActions";
import Input from "../form/Input";
import Select from "../form/Select";
import Textarea from "../form/Textarea";
import { lessonDurations } from "../../config/config";
import type { Candidate } from "../../types/Candidate";
import type { Instructor } from "../../types/Instructor";
import type { Lesson } from "../../types/Lesson";
import type { LessonStatus } from "../../types/types";
import { dateInputValue } from "../../logic/formatDate";
import { allowedStatuses } from "../../logic/lessonValidation";

interface LessonFormArgs {
  lesson?: Lesson; // undefined = nova vožnja
  candidates: Array<Candidate>;
  instructors: Array<Instructor>;
  // predodabir pri zakazivanju s detalja kandidata
  defaults?: { candidateId?: number };
  message?: string;
  errors?: Record<string, string>;
  isSubmitting?: boolean;
  cancelTo: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

const statusLabels: Record<LessonStatus, string> = {
  scheduled: "Zakazano",
  completed: "Odrađeno",
  cancelled: "Otkazano",
};

function field(name: string, errors: Record<string, string>) {
  const error = errors[name];
  return {
    id: `lesson-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `lesson-${name}-error` : undefined,
  };
}

const sectionTitle = "text-base font-semibold text-slate-900";

export default function LessonForm({
  lesson,
  candidates,
  instructors,
  defaults,
  message,
  errors = {},
  isSubmitting = false,
  cancelTo,
  onSubmit,
}: LessonFormArgs) {
  const duration = lesson?.durationMinutes ?? 90;
  const currentStatus = lesson?.status ?? "scheduled";

  return (
    <form
      noValidate
      onSubmit={onSubmit ?? ((e) => e.preventDefault())}
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {message && (
        <Alert variant="error" title="Vožnja nije spremljena">
          {message}
        </Alert>
      )}

      <fieldset className="flex flex-col gap-4">
        <legend className={`${sectionTitle} mb-4`}>Sudionici</legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="lesson-candidateId"
            label="Kandidat"
            required
            error={errors.candidateId}
          >
            <Select
              {...field("candidateId", errors)}
              defaultValue={lesson?.candidateId ?? defaults?.candidateId ?? ""}
            >
              <option value="">Odaberite kandidata</option>
              {candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.firstName} {candidate.lastName} (
                  {candidate.candidateNumber})
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            id="lesson-instructorId"
            label="Instruktor"
            required
            error={errors.instructorId}
          >
            <Select
              {...field("instructorId", errors)}
              defaultValue={lesson?.instructorId ?? ""}
            >
              <option value="">Odaberite instruktora</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.firstName} {instructor.lastName}
                </option>
              ))}
            </Select>
          </FormField>
        </div>
      </fieldset>

      <hr className="border-slate-200" />

      <fieldset className="flex flex-col gap-4">
        <legend className={`${sectionTitle} mb-4`}>Termin</legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="lesson-date"
            label="Datum"
            required
            hint="Vožnja se ne može zakazati u prošlosti."
            error={errors.date}
          >
            <Input
              {...field("date", errors)}
              type="date"
              defaultValue={dateInputValue(lesson?.date)}
            />
          </FormField>

          <FormField
            id="lesson-startTime"
            label="Vrijeme početka"
            required
            hint="Između 7 i 20 sati."
            error={errors.startTime}
          >
            <Input
              {...field("startTime", errors)}
              type="time"
              min="07:00"
              max="20:00"
              step={900}
              defaultValue={lesson?.startTime}
            />
          </FormField>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-sm font-medium text-slate-700">
            Trajanje
            <span className="ml-0.5 text-red-700" aria-hidden="true">
              *
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-3 sm:w-80">
            {lessonDurations.map((minutes) => (
              <label
                key={minutes}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:text-blue-700 sm:h-10"
              >
                <input
                  type="radio"
                  name="durationMinutes"
                  value={minutes}
                  defaultChecked={duration === minutes}
                  className="sr-only"
                />
                {minutes} min
              </label>
            ))}
          </div>
          {errors.durationMinutes && (
            <p className="text-sm text-red-700">{errors.durationMinutes}</p>
          )}
        </fieldset>

        {/* Nova vožnja uvijek kreće kao zakazana, pa polja nema.
            Pri uređivanju se nude samo dopušteni prijelazi. */}
        {lesson && (
          <FormField
            id="lesson-status"
            label="Status"
            hint={
              currentStatus === "scheduled"
                ? undefined
                : "Status odrađene ili otkazane vožnje više se ne mijenja."
            }
            error={errors.status}
          >
            <Select {...field("status", errors)} defaultValue={currentStatus}>
              {allowedStatuses(currentStatus).map((value) => (
                <option key={value} value={value}>
                  {statusLabels[value]}
                </option>
              ))}
            </Select>
          </FormField>
        )}

        <FormField
          id="lesson-note"
          label="Napomena"
          hint="Najviše 300 znakova."
          error={errors.note}
        >
          <Textarea
            {...field("note", errors)}
            maxLength={300}
            defaultValue={lesson?.note}
          />
        </FormField>
      </fieldset>

      <FormActions
        cancelTo={cancelTo}
        submitLabel={lesson ? "Spremi promjene" : "Zakaži vožnju"}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
