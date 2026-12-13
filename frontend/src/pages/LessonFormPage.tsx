import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import Alert from "../components/Alert";
import LoadingState from "../components/LoadingState";
import RecordNotFound from "../components/RecordNotFound";
import LessonForm from "../components/lessons/LessonForm";
import { useAuth } from "../context/AuthContext";
import { useLessonsData } from "../hooks/useLessonsData";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createLesson, updateLesson } from "../store/lessonsSlice";
import { selectLessonById } from "../store/lessonsSelectors";
import { selectCandidates } from "../store/candidatesSelectors";
import { selectInstructors } from "../store/instructorsSelectors";
import { formatDate } from "../logic/formatDate";
import {
  lessonFromForm,
  validateLesson,
  type LessonErrors,
} from "../logic/lessonValidation";
import { notify } from "../utils/notify";

interface LessonFormPageArgs {
  mode: "create" | "edit";
}

// /lessons/new i /lessons/:id/edit
export default function LessonFormPage({ mode }: LessonFormPageArgs) {
  const { id } = useParams();
  const lessonId = Number(id);
  const isEdit = mode === "edit";

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { token } = useAuth();

  // kandidat predodabran sa "Zakaži vožnju" na detalju kandidata
  const preselected = (location.state as { candidateId?: number } | null)
    ?.candidateId;

  // vožnje, kandidati i instruktori (ne dohvaća ponovno ako su u storeu)
  const { status, error, retry } = useLessonsData();
  const candidates = useAppSelector(selectCandidates);
  const instructors = useAppSelector(selectInstructors);
  const lessons = useAppSelector((state) => state.lessons.items);
  const lesson = useAppSelector((state) =>
    isEdit ? selectLessonById(state, lessonId) : undefined,
  );

  const [errors, setErrors] = useState<LessonErrors>({});
  const [message, setMessage] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backTo = isEdit ? `/lessons/${lessonId}` : "/lessons";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = lessonFromForm(event.currentTarget, lesson);
    // vlastiti termin se ne broji kao preklapanje
    const validationErrors = validateLesson(
      values,
      lessons,
      isEdit ? lessonId : undefined,
    );
    setErrors(validationErrors);
    setMessage(undefined);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    // POST ili PUT; store se ažurira odgovorom, popis se ne dohvaća ponovno
    const result = isEdit
      ? await dispatch(updateLesson({ id: lessonId, data: values, token }))
      : await dispatch(createLesson({ data: values, token }));

    if (
      createLesson.fulfilled.match(result) ||
      updateLesson.fulfilled.match(result)
    ) {
      notify.success("Vožnja je spremljena.");
      navigate(`/lessons/${result.payload.id}`, { replace: true });
      return;
    }

    setErrors(result.payload?.fields ?? {});
    setMessage(result.payload?.message ?? "Vožnja nije spremljena.");
    setIsSubmitting(false);
  }

  if (isEdit && !lesson && status === "succeeded") {
    return (
      <RecordNotFound
        title="Vožnja ne postoji"
        backTo="/lessons"
        backLabel="Natrag na vožnje"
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
    if (status === "loading" || (isEdit && !lesson)) {
      return <LoadingState />;
    }

    return (
      <LessonForm
        // novi key kad se promijeni vožnja, da se polja ponovno popune
        key={lesson?.id ?? "new"}
        lesson={lesson}
        candidates={candidates}
        instructors={instructors}
        defaults={{ candidateId: preselected }}
        message={message}
        errors={errors}
        isSubmitting={isSubmitting}
        cancelTo={backTo}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>{isEdit ? "Vožnja" : "Vožnje"}</BackLink>

      <PageHeader
        title={isEdit ? "Uredi vožnju" : "Zakaži vožnju"}
        subtitle={
          lesson
            ? `${formatDate(lesson.date)} u ${lesson.startTime}`
            : "Polja označena zvjezdicom su obavezna."
        }
      />

      {renderForm()}
    </section>
  );
}
