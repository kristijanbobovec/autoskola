import Alert from "../Alert";
import FormField from "../form/FormField";
import FormActions from "../form/FormActions";
import Input from "../form/Input";
import Select from "../form/Select";
import type { Category } from "../../types/Category";
import type { Instructor } from "../../types/Instructor";

interface InstructorFormArgs {
  instructor?: Instructor; // undefined = novi instruktor
  categories: Array<Category>;
  message?: string;
  errors?: Record<string, string>;
  isSubmitting?: boolean;
  cancelTo: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

function field(name: string, errors: Record<string, string>) {
  const error = errors[name];
  return {
    id: `instructor-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `instructor-${name}-error` : undefined,
  };
}

export default function InstructorForm({
  instructor,
  categories,
  message,
  errors = {},
  isSubmitting = false,
  cancelTo,
  onSubmit,
}: InstructorFormArgs) {
  return (
    <form
      noValidate
      onSubmit={onSubmit ?? ((e) => e.preventDefault())}
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {message && (
        <Alert variant="error" title="Instruktor nije spremljen">
          {message}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="instructor-firstName"
          label="Ime"
          required
          error={errors.firstName}
        >
          <Input
            {...field("firstName", errors)}
            autoComplete="given-name"
            defaultValue={instructor?.firstName}
          />
        </FormField>

        <FormField
          id="instructor-lastName"
          label="Prezime"
          required
          error={errors.lastName}
        >
          <Input
            {...field("lastName", errors)}
            autoComplete="family-name"
            defaultValue={instructor?.lastName}
          />
        </FormField>

        <FormField
          id="instructor-email"
          label="E-pošta"
          required
          error={errors.email}
        >
          <Input
            {...field("email", errors)}
            type="email"
            autoComplete="email"
            defaultValue={instructor?.email}
          />
        </FormField>

        <FormField
          id="instructor-phone"
          label="Telefon"
          hint="Npr. +385 91 123 4567"
          error={errors.phone}
        >
          <Input
            {...field("phone", errors)}
            type="tel"
            autoComplete="tel"
            defaultValue={instructor?.phone}
          />
        </FormField>

        <FormField
          id="instructor-categoryId"
          label="Kategorija koju poučava"
          required
          error={errors.categoryId}
          className="sm:col-span-2"
        >
          <Select
            {...field("categoryId", errors)}
            defaultValue={instructor?.categoryId ?? ""}
          >
            <option value="">Odaberite kategoriju</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.code} – {category.name}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormActions
        cancelTo={cancelTo}
        submitLabel={instructor ? "Spremi promjene" : "Dodaj instruktora"}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
