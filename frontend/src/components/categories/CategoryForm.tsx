import Alert from "../Alert";
import FormField from "../form/FormField";
import FormActions from "../form/FormActions";
import Input from "../form/Input";
import type { Category } from "../../types/Category";

interface CategoryFormArgs {
  category?: Category; // undefined = nova kategorija
  message?: string;
  errors?: Record<string, string>;
  isSubmitting?: boolean;
  cancelTo: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
}

function field(name: string, errors: Record<string, string>) {
  const error = errors[name];
  return {
    id: `category-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `category-${name}-error` : undefined,
  };
}

export default function CategoryForm({
  category,
  message,
  errors = {},
  isSubmitting = false,
  cancelTo,
  onSubmit,
}: CategoryFormArgs) {
  return (
    <form
      noValidate
      onSubmit={onSubmit ?? ((e) => e.preventDefault())}
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {message && (
        <Alert variant="error" title="Kategorija nije spremljena">
          {message}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[10rem_1fr]">
        <FormField
          id="category-code"
          label="Oznaka"
          required
          hint="Npr. B ili CE"
          error={errors.code}
        >
          <Input
            {...field("code", errors)}
            className="uppercase"
            maxLength={3}
            defaultValue={category?.code}
          />
        </FormField>

        <FormField
          id="category-name"
          label="Naziv"
          required
          error={errors.name}
        >
          <Input {...field("name", errors)} defaultValue={category?.name} />
        </FormField>
      </div>

      <FormActions
        cancelTo={cancelTo}
        submitLabel={category ? "Spremi promjene" : "Dodaj kategoriju"}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
