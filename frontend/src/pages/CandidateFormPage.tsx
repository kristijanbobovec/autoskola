import BackLink from "../components/BackLink";
import PageHeader from "../components/PageHeader";
import CandidateForm from "../components/candidates/CandidateForm";
import {
  DUMMY_CANDIDATES,
  DUMMY_CATEGORIES,
  DUMMY_INSTRUCTORS,
} from "../data/dummy";

interface CandidateFormPageArgs {
  mode: "create" | "edit";
}

// /candidates/new i /candidates/:id/edit
export default function CandidateFormPage({ mode }: CandidateFormPageArgs) {
  // TODO: kod uređivanja dohvatiti kandidata prema :id
  const candidate = mode === "edit" ? DUMMY_CANDIDATES[0] : undefined;
  const backTo = candidate ? `/candidates/${candidate.id}` : "/candidates";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 sm:gap-6">
      <BackLink to={backTo}>
        {candidate
          ? `${candidate.firstName} ${candidate.lastName}`
          : "Kandidati"}
      </BackLink>

      <PageHeader
        title={candidate ? "Uredi kandidata" : "Novi kandidat"}
        subtitle={
          candidate
            ? candidate.candidateNumber
            : "Polja označena zvjezdicom su obavezna."
        }
      />

      <CandidateForm
        candidate={candidate}
        categories={DUMMY_CATEGORIES}
        instructors={DUMMY_INSTRUCTORS}
        cancelTo={backTo}
        // primjer greške: message="Podaci nisu ispravni." errors={{ firstName: "Ime je obavezno." }}
      />
    </section>
  );
}
