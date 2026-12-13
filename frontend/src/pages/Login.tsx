import { useState } from "react";
import { Link } from "react-router";
import { EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import AuthLayout from "../layout/AuthLayout";
import Alert from "../components/Alert";
import Button from "../components/Button";
import FormField from "../components/form/FormField";
import Input from "../components/form/Input";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../logic/errorMessage";

// Preusmjeravanje nakon prijave radi GuestRoute (natrag na state.from)
export default function Login() {
  const { login, sessionExpired } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    if (!email.trim() || !password) {
      setError("Unesite e-poštu i lozinku.");
      return;
    }

    setError(undefined);
    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(errorMessage(err));
      setIsSubmitting(false);
    }
  }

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
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      >
        {sessionExpired && !error && (
          <Alert variant="info">Sesija je istekla, prijavite se ponovno.</Alert>
        )}
        {error && <Alert variant="error">{error}</Alert>}

        <FormField id="login-email" label="E-pošta">
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            icon={EnvelopeIcon}
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField id="login-password" label="Lozinka">
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            icon={LockClosedIcon}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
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
