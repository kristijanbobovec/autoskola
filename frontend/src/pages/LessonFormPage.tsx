import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import LessonForm from "../components/lessons/LessonForm";
import {
  DUMMY_CANDIDATES,
  DUMMY_INSTRUCTORS,
  DUMMY_LESSONS,
} from "../data/dummy";
import { formatDate } from "../utils/formatDate";

interface LessonFormPageArgs {
  mode: "create" | "edit";
}

// /lessons/new i /lessons/:id/edit
export default function LessonFormPage({ mode }: LessonFormPageArgs) {
  // TODO: kod uređivanja dohvatiti vožnju prema :id
  const lesson = mode === "edit" ? DUMMY_LESSONS[3] : undefined;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to="/lessons">Vožnje</BackLink>

      <PageHeader
        title={lesson ? "Uredi vožnju" : "Zakaži vožnju"}
        subtitle={
          lesson
            ? `${formatDate(lesson.date)} u ${lesson.startTime}`
            : "Polja označena zvjezdicom su obavezna."
        }
      />

      <LessonForm
        lesson={lesson}
        candidates={DUMMY_CANDIDATES}
        instructors={DUMMY_INSTRUCTORS}
        cancelTo="/lessons"
        // primjer greške preklapanja: errors={{ startTime: "Instruktor u tom terminu već ima vožnju." }}
      />
    </section>
  );
}
