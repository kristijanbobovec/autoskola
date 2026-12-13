import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import Alert from "../components/Alert";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import InstructorForm from "../components/instructors/InstructorForm";
import { useAuth } from "../context/AuthContext";
import { useInstructorsData } from "../hooks/useInstructorsData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createInstructor, updateInstructor } from "../store/instructorsSlice";
import { selectInstructorById } from "../store/instructorsSelectors";
import { notify } from "../utils/notify";
import {
  instructorFromForm,
  validateInstructor,
  type InstructorErrors,
} from "../logic/instructorValidation";

interface InstructorFormPageArgs {
  mode: "create" | "edit";
}

// /instructors/new i /instructors/:id/edit (obje su staffOnly rute)
export default function InstructorFormPage({ mode }: InstructorFormPageArgs) {
  const { id } = useParams();
  const instructorId = Number(id);
  const isEdit = mode === "edit";

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { token } = useAuth();

  // kategorije i postojeći instruktori (ne dohvaća ponovno ako su u storeu)
  const { status, error, retry } = useInstructorsData();
  const categories = useAppSelector((state) => state.categories.items);
  const instructors = useAppSelector((state) => state.instructors.items);
  const instructor = useAppSelector((state) =>
    isEdit ? selectInstructorById(state, instructorId) : undefined,
  );

  const [errors, setErrors] = useState<InstructorErrors>({});
  const [message, setMessage] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backTo = isEdit ? `/instructors/${instructorId}` : "/instructors";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = instructorFromForm(event.currentTarget);
    // kod uređivanja vlastita e-pošta nije duplikat
    const validationErrors = validateInstructor(
      values,
      instructors,
      isEdit ? instructorId : undefined,
    );
    setErrors(validationErrors);
    setMessage(undefined);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    // POST ili PUT; store se ažurira odgovorom, popis se ne dohvaća ponovno
    const result = isEdit
      ? await dispatch(
          updateInstructor({ id: instructorId, data: values, token }),
        )
      : await dispatch(createInstructor({ data: values, token }));

    if (
      createInstructor.fulfilled.match(result) ||
      updateInstructor.fulfilled.match(result)
    ) {
      notify.success("Instruktor je spremljen.");
      navigate(`/instructors/${result.payload.id}`, { replace: true });
      return;
    }

    setErrors(result.payload?.fields ?? {});
    setMessage(result.payload?.message ?? "Instruktor nije spremljen.");
    setIsSubmitting(false);
  }

  if (isEdit && !instructor && status === "succeeded") {
    return (
      <RecordNotFound
        title="Instruktor ne postoji"
        backTo="/instructors"
        backLabel="Natrag na instruktore"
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
    if (status === "loading" || (isEdit && !instructor)) {
      return <LoadingState />;
    }

    return (
      <InstructorForm
        // novi key kad se promijeni instruktor, da se polja ponovno popune
        key={instructor?.id ?? "new"}
        instructor={instructor}
        categories={categories}
        message={message}
        errors={errors}
        isSubmitting={isSubmitting}
        cancelTo={backTo}
        onSubmit={handleSubmit}
      />
    );
  }

  const name = instructor
    ? `${instructor.firstName} ${instructor.lastName}`
    : "";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>
        {isEdit ? name || "Instruktor" : "Instruktori"}
      </BackLink>

      <PageHeader
        title={isEdit ? "Uredi instruktora" : "Novi instruktor"}
        subtitle={
          isEdit ? instructor?.email : "Polja označena zvjezdicom su obavezna."
        }
      />

      {renderForm()}
    </section>
  );
}
