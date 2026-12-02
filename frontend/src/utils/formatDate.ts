// 20. 1. 2026. (Intl za hr-HR dodaje vodeće nule, pa ručno)
export function formatDate(date: Date | string): string {
  const value = new Date(date);
  return `${value.getDate()}. ${value.getMonth() + 1}. ${value.getFullYear()}.`;
}

// Vrijednost za <input type="date"> (GGGG-MM-DD)
export function dateInputValue(value?: Date | string): string {
  if (!value) return "";
  return typeof value === "string"
    ? value.slice(0, 10)
    : value.toISOString().slice(0, 10);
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
