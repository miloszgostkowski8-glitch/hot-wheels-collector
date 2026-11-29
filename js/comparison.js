export function compareCars(first, second) {
  if (!first || !second) return null;

  return {
    names: [first.name, second.name],
    years: [first.year || "Nieznany", second.year || "Nieznany"],
    series: [
      first.series || "Nieznana",
      second.series || "Nieznana"
    ],
    purchasePrices: [
      Number(first.purchasePrice) || 0,
      Number(second.purchasePrice) || 0
    ],
    conditions: [
      first.condition || "Nieznany",
      second.condition || "Nieznany"
    ],
    images: [first.image || "", second.image || ""]
  };
}

export function comparePurchasePrices(first, second) {
  const a = Number(first.purchasePrice) || 0;
  const b = Number(second.purchasePrice) || 0;

  if (a === b) return "Ceny zakupu są takie same";

  return a < b
    ? `${first.name} był tańszy w zakupie`
    : `${second.name} był tańszy w zakupie`;
}

export function compareYears(first, second) {
  const a = Number(first.year);
  const b = Number(second.year);

  if (!a || !b) return "Brak danych o roku";

  if (a === b) return "Modele pochodzą z tego samego roku";

  return a < b
    ? `${first.name} jest starszy`
    : `${second.name} jest starszy`;
}
