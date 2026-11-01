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
    label: "Intruktori",
    to: "/instructors",
  },
  {
    label: "Lekcije",
    to: "/lessons",
  },
  {
    label: "Kategorije",
    to: "/categories",
  },
];

export { navigationLinks };
