import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import SortableHeader from "../components/table/SortableHeader";
import type { Candidate } from "../types/Candidate";

export default function Candidates() {
  const [candidates, setCandidates] = useState<Array<Candidate>>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch("http://localhost:4100/candidates");
      const data: Array<Candidate> = await response.json();
      setCandidates(data);

      console.log(data);
    }

    fetchData();
  }, []);

  return (
    <section>
      <PageHeader
        title="Kandidati"
        subtitle="Evidencija upisanih kandidata, njihovih instruktora i statusa propisa."
      />

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm mt-6">
        {" "}
        <table className="hidden w-full text-sm md:table">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <SortableHeader>Broj kandidata</SortableHeader>
              <SortableHeader>Ime i prezime</SortableHeader>
              <SortableHeader>Kategorija</SortableHeader>
              <SortableHeader>Instruktor</SortableHeader>
              <SortableHeader>Datum upisa</SortableHeader>
              <SortableHeader>Propisi</SortableHeader>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr>
                <td className="p-2">{candidate.candidateNumber}</td>
                <td className="p-2">
                  {candidate.firstName} {candidate.lastName}
                </td>
                <td className="p-2">B</td>
                <td className="p-2">Tomislav Jurić</td>
                <td className="p-2">14.1.2025</td>
                <td className="p-2">Položio</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
