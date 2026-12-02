import { useState } from "react";
import { Link } from "react-router";
import {
  EnvelopeIcon,
  LockClosedIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import AuthLayout from "../layout/AuthLayout";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormField from "../components/form/FormField";
import Input from "../components/form/Input";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../services/ApiClient";
import { errorMessage } from "../utils/errorMessage";

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

const emptyValues: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

// Ista pravila kao na poslužitelju (POST /register)
function validate(values: RegisterValues): RegisterErrors {
  const errors: RegisterErrors = {};
  if (values.name.trim().length < 2) errors.name = "Unesite ime i prezime.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Unesite ispravnu adresu e-pošte.";
  }
  if (values.password.length < 8) {
    errors.password = "Lozinka mora imati najmanje 8 znakova.";
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Lozinke se ne podudaraju.";
  }
  return errors;
}

// Nakon registracije korisnik je prijavljen, a GuestRoute ga preusmjerava
export default function Register() {
  const { register } = useAuth();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const field = event.target.name as keyof RegisterValues;
    setValues((current) => ({ ...current, [field]: event.target.value }));
    // makni grešku polja čim ga korisnik ispravlja
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    setError(undefined);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await register(values.name.trim(), values.email.trim(), values.password);
    } catch (err) {
      if (err instanceof ApiError && err.fields) {
        setErrors(err.fields);
      } else {
        setError(errorMessage(err));
      }
      setIsSubmitting(false);
    }
  }

  function fieldProps(field: keyof RegisterValues) {
    return {
      name: field,
      value: values[field],
      onChange: handleChange,
      disabled: isSubmitting,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field]
        ? `register-${field}-error`
        : field === "password"
          ? "register-password-hint"
          : undefined,
    };
  }

  return (
    <AuthLayout
      title="Registracija"
      subtitle="Izradite račun za rad s evidencijom autoškole."
      footer={
        <>
          Već imate račun?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-700 hover:underline"
          >
            Prijavite se
          </Link>
        </>
      }
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      >
        {error && <Alert variant="error">{error}</Alert>}

        <FormField
          id="register-name"
          label="Ime i prezime"
          required
          error={errors.name}
        >
          <Input
            id="register-name"
            {...fieldProps("name")}
            autoComplete="name"
            icon={UserIcon}
            autoFocus
          />
        </FormField>

        <FormField
          id="register-email"
          label="E-pošta"
          required
          error={errors.email}
        >
          <Input
            id="register-email"
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            icon={EnvelopeIcon}
          />
        </FormField>

        <FormField
          id="register-password"
          label="Lozinka"
          required
          hint="Najmanje 8 znakova."
          error={errors.password}
        >
          <Input
            id="register-password"
            {...fieldProps("password")}
            type="password"
            autoComplete="new-password"
            icon={LockClosedIcon}
          />
        </FormField>

        <FormField
          id="register-confirmPassword"
          label="Ponovite lozinku"
          required
          error={errors.confirmPassword}
        >
          <Input
            id="register-confirmPassword"
            {...fieldProps("confirmPassword")}
            type="password"
            autoComplete="new-password"
            icon={LockClosedIcon}
          />
        </FormField>

        <Button
          type="submit"
          loading={isSubmitting}
          loadingText="Registracija…"
          className="mt-2 w-full"
        >
          Izradi račun
        </Button>
      </form>
    </AuthLayout>
  );
}
