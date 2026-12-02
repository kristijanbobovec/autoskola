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

// TODO: stanje polja, provjera lozinki, slanje na POST /register
export default function Register() {
  const error: string | undefined = undefined;
  const errors: Record<string, string> = {}; // npr. { email: "Adresa je već zauzeta." }
  const isSubmitting = false;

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
        onSubmit={(e) => e.preventDefault()}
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
            name="name"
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
            name="email"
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
            name="password"
            type="password"
            autoComplete="new-password"
            icon={LockClosedIcon}
          />
        </FormField>

        <FormField
          id="register-confirm"
          label="Ponovite lozinku"
          required
          error={errors.confirmPassword}
        >
          <Input
            id="register-confirm"
            name="confirmPassword"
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
