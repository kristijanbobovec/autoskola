// 20. 1. 2026. (Intl za hr-HR dodaje vodeće nule, pa ručno)
export function formatDate(date: Date | string): string {
  const value = new Date(date);
  return `${value.getDate()}. ${value.getMonth() + 1}. ${value.getFullYear()}.`;
}

// Vrijednost za <input type="date"> (GGGG-MM-DD).
// Datum se čita u lokalnoj zoni: toISOString() daje UTC, pa bi u Hrvatskoj
// (UTC+1/+2) između ponoći i 1–2 h ujutro vratio jučerašnji datum.
export function dateInputValue(value?: Date | string): string {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);

  const pad = (n: number) => String(n).padStart(2, "0");
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
}

// Broj navršenih godina
export function calculateAge(dateOfBirth: Date | string): number {
  const birth = new Date(dateOfBirth);
  const today = new Date();
  let years = today.getFullYear() - birth.getFullYear();
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() >= birth.getDate());
  if (!hadBirthday) years--;
  return years;
}
