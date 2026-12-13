import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import Alert from "../components/Alert";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import CandidateForm from "../components/candidates/CandidateForm";
import { useAuth } from "../context/AuthContext";
import { useCandidatesData } from "../hooks/useCandidatesData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createCandidate, updateCandidate } from "../store/candidatesSlice";
import { selectCandidateById } from "../store/candidatesSelectors";
import { dateInputValue } from "../logic/formatDate";
import { notify } from "../utils/notify";
import {
  candidateFromForm,
  nextCandidateNumber,
  validateCandidate,
  type CandidateErrors,
} from "../logic/candidateValidation";

interface CandidateFormPageArgs {
  mode: "create" | "edit";
}

function today() {
  return dateInputValue(new Date());
}

// /candidates/new i /candidates/:id/edit
export default function CandidateFormPage({ mode }: CandidateFormPageArgs) {
  const { id } = useParams();
  const candidateId = Number(id);
  const isEdit = mode === "edit";

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { token } = useAuth();

  // kategorije, instruktori i postojeći kandidati (ne dohvaća ponovno ako su u storeu)
  const { status, error, retry } = useCandidatesData();
  const categories = useAppSelector((state) => state.categories.items);
  const instructors = useAppSelector((state) => state.instructors.items);
  const candidates = useAppSelector((state) => state.candidates.items);
  const candidate = useAppSelector((state) =>
    isEdit ? selectCandidateById(state, candidateId) : undefined,
  );

  const [errors, setErrors] = useState<CandidateErrors>({});
  const [message, setMessage] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backTo = isEdit ? `/candidates/${candidateId}` : "/candidates";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = candidateFromForm(event.currentTarget);
    // kod uređivanja vlastiti broj kandidata nije duplikat
    const validationErrors = validateCandidate(
      values,
      candidates,
      isEdit ? candidateId : undefined,
    );
    setErrors(validationErrors);
    setMessage(undefined);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    // POST ili PUT; store se ažurira odgovorom, popis se ne dohvaća ponovno
    const result = isEdit
      ? await dispatch(
          updateCandidate({ id: candidateId, data: values, token }),
        )
      : await dispatch(createCandidate({ data: values, token }));

    if (
      createCandidate.fulfilled.match(result) ||
      updateCandidate.fulfilled.match(result)
    ) {
      notify.success("Kandidat je spremljen.");
      navigate(`/candidates/${result.payload.id}`, { replace: true });
      return;
    }

    setErrors(result.payload?.fields ?? {});
    setMessage(result.payload?.message ?? "Kandidat nije spremljen.");
    setIsSubmitting(false);
  }

  if (isEdit && !candidate && status === "succeeded") {
    return (
      <RecordNotFound
        title="Kandidat ne postoji"
        backTo="/candidates"
        backLabel="Natrag na kandidate"
      />
    );
  }

  function renderForm() {
    if (status === "failed") {
      return (
        <Alert
          variant="error"
          title="Podaci za obrazac nisu učitani"
          onRetry={retry}
        >
          {error}
        </Alert>
      );
    }
    if (status === "loading" || (isEdit && !candidate)) {
      return <LoadingState />;
    }

    return (
      <CandidateForm
        // novi key kad se promijeni kandidat, da se polja ponovno popune
        key={candidate?.id ?? "new"}
        candidate={candidate}
        categories={categories}
        instructors={instructors}
        defaults={{
          candidateNumber: nextCandidateNumber(candidates),
          enrolledAt: today(),
        }}
        message={message}
        errors={errors}
        isSubmitting={isSubmitting}
        cancelTo={backTo}
        onSubmit={handleSubmit}
      />
    );
  }

  const name = candidate ? `${candidate.firstName} ${candidate.lastName}` : "";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>
        {isEdit ? name || "Kandidat" : "Kandidati"}
      </BackLink>

      <PageHeader
        title={isEdit ? "Uredi kandidata" : "Novi kandidat"}
        subtitle={
          isEdit
            ? candidate?.candidateNumber
            : "Polja označena zvjezdicom su obavezna."
        }
      />

      {renderForm()}
    </section>
  );
}
