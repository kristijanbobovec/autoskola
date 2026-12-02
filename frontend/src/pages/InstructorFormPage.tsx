import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import InstructorForm from "../components/instructors/InstructorForm";
import { DUMMY_CATEGORIES, DUMMY_INSTRUCTORS } from "../data/dummy";

interface InstructorFormPageArgs {
  mode: "create" | "edit";
}

// /instructors/new i /instructors/:id/edit
export default function InstructorFormPage({ mode }: InstructorFormPageArgs) {
  // TODO: kod uređivanja dohvatiti instruktora prema :id
  const instructor = mode === "edit" ? DUMMY_INSTRUCTORS[0] : undefined;
  const backTo = instructor ? `/instructors/${instructor.id}` : "/instructors";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>
        {instructor
          ? `${instructor.firstName} ${instructor.lastName}`
          : "Instruktori"}
      </BackLink>

      <PageHeader
        title={instructor ? "Uredi instruktora" : "Novi instruktor"}
        subtitle="Polja označena zvjezdicom su obavezna."
      />

      <InstructorForm
        instructor={instructor}
        categories={DUMMY_CATEGORIES}
        cancelTo={backTo}
      />
    </section>
  );
}
