import PageHeader from "../PageHeader";
import CandidateListSkeleton from "./CandidateListSkeleton";

// Prikazuje se dok loader prvi put dohvaća podatke (HydrateFallback).
export default function CandidatesFallback() {
  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        title="Kandidati"
        subtitle="Evidencija upisanih kandidata, njihovih instruktora i statusa propisa."
      />
      <CandidateListSkeleton />
    </section>
  );
}
