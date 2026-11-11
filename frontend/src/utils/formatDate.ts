// 20. 1. 2026. (Intl za hr-HR dodaje vodeće nule, pa ručno)
export function formatDate(date: Date | string): string {
  const value = new Date(date);
  return `${value.getDate()}. ${value.getMonth() + 1}. ${value.getFullYear()}.`;
}
