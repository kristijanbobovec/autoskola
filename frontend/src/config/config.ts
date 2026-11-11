export interface NavigationLinkRecord {
  label: string;
  to: string;
}

const navigationLinks: Array<NavigationLinkRecord> = [
  {
    label: "Kandidati",
    to: "/candidates",
  },
  {
    label: "Instruktori",
    to: "/instructors",
  },
];

export interface SortFieldRecord {
  label: string;
  field: string;
}

const candidateSortFields: Array<SortFieldRecord> = [
  { label: "Broj kandidata", field: "candidateNumber" },
  { label: "Ime i prezime", field: "lastName" },
  { label: "Kategorija", field: "categoryId" },
  { label: "Instruktor", field: "instructorId" },
  { label: "Datum upisa", field: "enrolledAt" },
  { label: "Propisi", field: "theoryPassed" },
];

const pageSizeOptions: Array<number> = [10, 20, 50];

export { navigationLinks, candidateSortFields, pageSizeOptions };
