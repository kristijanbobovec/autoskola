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
];

export { navigationLinks };
