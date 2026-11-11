import { isRouteErrorResponse, useRevalidator, useRouteError } from "react-router";
import Alert from "../Alert";
import PageHeader from "../PageHeader";

// errorElement rute /candidates (loader baci Response kad API vrati grešku)
export default function CandidatesError() {
  const error = useRouteError();
  const revalidator = useRevalidator();

  const message = isRouteErrorResponse(error)
    ? String(error.data || error.statusText)
    : "Poslužitelj nije dostupan. Provjerite vezu s internetom i pokušajte ponovno.";

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader title="Kandidati" />
      <Alert
        variant="error"
        title="Popis kandidata nije moguće učitati"
        onRetry={() => revalidator.revalidate()}
      >
        {message}
      </Alert>
    </section>
  );
}
