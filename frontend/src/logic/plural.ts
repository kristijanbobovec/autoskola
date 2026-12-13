// Hrvatska množina: 1 vožnja, 2–4 vožnje, 5+ vožnji (11–14 idu uz "vožnji")
function pluralForm(count: number): "one" | "few" | "many" {
  const lastTwo = count % 100;
  const last = count % 10;
  if (last === 1 && lastTwo !== 11) return "one";
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return "few";
  return "many";
}

// Rečenica uz brisanje kandidata: "Obrisane su i 3 povezane vožnje."
export function deletedLessonsText(count: number): string | undefined {
  if (count === 0) return undefined;

  switch (pluralForm(count)) {
    case "one":
      return `Obrisana je i ${count} povezana vožnja.`;
    case "few":
      return `Obrisane su i ${count} povezane vožnje.`;
    default:
      return `Obrisano je i ${count} povezanih vožnji.`;
  }
}
