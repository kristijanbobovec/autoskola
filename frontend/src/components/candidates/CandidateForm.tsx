import Alert from "../Alert";
import FormField from "../form/FormField";
import FormActions from "../form/FormActions";
import Input from "../form/Input";
import Select from "../form/Select";
import Checkbox from "../form/Checkbox";
import type { Candidate } from "../../types/Candidate";
import type { Category } from "../../types/Category";
import type { Instructor } from "../../types/Instructor";
import { dateInputValue } from "../../utils/formatDate";

interface CandidateFormArgs {
  candidate?: Candidate; // undefined = novi kandidat
  categories: Array<Category>;
  instructors: Array<Instructor>;
  message?: string; // opća poruka greške s API-ja
  errors?: Record<string, string>; // greške po polju ({ fields } s API-ja)
  isSubmitting?: boolean;
  cancelTo: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

const sectionTitle = "text-base font-semibold text-slate-900";

// Pomoćno: id, name i aria atributi za polje s greškom
function field(name: string, errors: Record<string, string>) {
  const error = errors[name];
  return {
    id: `candidate-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `candidate-${name}-error` : undefined,
  };
}

export default function CandidateForm({
  candidate,
  categories,
  instructors,
  message,
  errors = {},
  isSubmitting = false,
  cancelTo,
  onSubmit,
}: CandidateFormArgs) {
  return (
    <form
      noValidate
      onSubmit={onSubmit ?? ((e) => e.preventDefault())}
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {message && (
        <Alert variant="error" title="Kandidat nije spremljen">
          {message}
        </Alert>
      )}

      <fieldset className="flex flex-col gap-4">
        <legend className={`${sectionTitle} mb-4`}>Osobni podaci</legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="candidate-firstName"
            label="Ime"
            required
            error={errors.firstName}
          >
            <Input
              {...field("firstName", errors)}
              autoComplete="given-name"
              defaultValue={candidate?.firstName}
            />
          </FormField>

          <FormField
            id="candidate-lastName"
            label="Prezime"
            required
            error={errors.lastName}
          >
            <Input
              {...field("lastName", errors)}
              autoComplete="family-name"
              defaultValue={candidate?.lastName}
            />
          </FormField>

          <FormField
            id="candidate-dateOfBirth"
            label="Datum rođenja"
            required
            hint="Kandidat mora imati najmanje 16 godina."
            error={errors.dateOfBirth}
          >
            <Input
              {...field("dateOfBirth", errors)}
              type="date"
              defaultValue={dateInputValue(candidate?.dateOfBirth)}
            />
          </FormField>

          <div className="hidden sm:block" />

          <FormField id="candidate-email" label="E-pošta" error={errors.email}>
            <Input
              {...field("email", errors)}
              type="email"
              autoComplete="email"
              defaultValue={candidate?.email}
            />
          </FormField>

          <FormField
            id="candidate-phone"
            label="Telefon"
            hint="Npr. +385 91 123 4567"
            error={errors.phone}
          >
            <Input
              {...field("phone", errors)}
              type="tel"
              autoComplete="tel"
              defaultValue={candidate?.phone}
            />
          </FormField>
        </div>
      </fieldset>

      <hr className="border-slate-200" />

      <fieldset className="flex flex-col gap-4">
        <legend className={`${sectionTitle} mb-4`}>Obuka</legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="candidate-candidateNumber"
            label="Broj kandidata"
            required
            hint="Oblik AK-2026-001"
            error={errors.candidateNumber}
          >
            <Input
              {...field("candidateNumber", errors)}
              placeholder="AK-2026-001"
              defaultValue={candidate?.candidateNumber}
            />
          </FormField>

          <FormField
            id="candidate-enrolledAt"
            label="Datum upisa"
            required
            error={errors.enrolledAt}
          >
            <Input
              {...field("enrolledAt", errors)}
              type="date"
              defaultValue={dateInputValue(candidate?.enrolledAt)}
            />
          </FormField>

          <FormField
            id="candidate-categoryId"
            label="Kategorija"
            required
            error={errors.categoryId}
          >
            <Select
              {...field("categoryId", errors)}
              defaultValue={candidate?.categoryId ?? ""}
            >
              <option value="">Odaberite kategoriju</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.code} – {category.name}
                </option>
              ))}
            </Select>
          </FormField>

          {/* TODO: filtrirati instruktore prema odabranoj kategoriji */}
          <FormField
            id="candidate-instructorId"
            label="Instruktor"
            error={errors.instructorId}
          >
            <Select
              {...field("instructorId", errors)}
              defaultValue={candidate?.instructorId ?? ""}
            >
              <option value="">Bez instruktora</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.firstName} {instructor.lastName}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <Checkbox
          name="theoryPassed"
          label="Položen ispit iz propisa"
          defaultChecked={candidate?.theoryPassed ?? false}
        />
      </fieldset>

      <FormActions
        cancelTo={cancelTo}
        submitLabel={candidate ? "Spremi promjene" : "Dodaj kandidata"}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
