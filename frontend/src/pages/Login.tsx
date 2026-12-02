import { Link } from "react-router";
import { EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import AuthLayout from "../layout/AuthLayout";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormField from "../components/form/FormField";
import Input from "../components/form/Input";

// TODO: stanje polja, slanje na POST /login, spremanje tokena, preusmjeravanje
export default function Login() {
  const error: string | undefined = undefined; // npr. "Neispravna e-pošta ili lozinka."
  const isSubmitting = false;

  return (
    <AuthLayout
      title="Prijava"
      subtitle="Prijavite se za upis i uređivanje kandidata."
      footer={
        <>
          Nemate račun?{" "}
          <Link
            to="/register"
            className="font-semibold text-blue-700 hover:underline"
          >
            Registrirajte se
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

        <FormField id="login-email" label="E-pošta">
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            icon={EnvelopeIcon}
            autoFocus
          />
        </FormField>

        <FormField id="login-password" label="Lozinka">
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            icon={LockClosedIcon}
          />
        </FormField>

        <Button
          type="submit"
          loading={isSubmitting}
          loadingText="Prijava…"
          className="mt-2 w-full"
        >
          Prijavi se
        </Button>
      </form>
    </AuthLayout>
  );
}
