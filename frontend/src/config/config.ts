export interface NavigationLinkRecord {
  label: string;
  to: string;
}

const navigationLinks: Array<NavigationLinkRecord> = [
  { label: "Kandidati", to: "/candidates" },
  { label: "Instruktori", to: "/instructors" },
  { label: "Vožnje", to: "/lessons" },
  { label: "Kategorije", to: "/categories" },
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

const instructorSortFields: Array<SortFieldRecord> = [
  { label: "Ime i prezime", field: "lastName" },
  { label: "Kategorija", field: "categoryId" },
  { label: "E-pošta", field: "email" },
  { label: "Telefon", field: "phone" },
];

const lessonSortFields: Array<SortFieldRecord> = [
  { label: "Datum", field: "date" },
  { label: "Vrijeme", field: "startTime" },
  { label: "Kandidat", field: "candidateId" },
  { label: "Instruktor", field: "instructorId" },
  { label: "Status", field: "status" },
];

const pageSizeOptions: Array<number> = [10, 20, 50];

const lessonDurations: Array<number> = [45, 90];

export {
  navigationLinks,
  candidateSortFields,
  instructorSortFields,
  lessonSortFields,
  pageSizeOptions,
  lessonDurations,
};
