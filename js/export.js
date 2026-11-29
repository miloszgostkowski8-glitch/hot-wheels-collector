import { getLibrary } from "./library.js";

export function exportJSON() {
  const data = {
    app: "HOT WHEELS COLLECTOR",
    exportDate: new Date().toISOString(),
    cars: getLibrary()
  };

  downloadFile(
    JSON.stringify(data, null, 2),
    "hot-wheels-collection.json",
    "application/json"
  );
}

export function exportCSV() {
  const cars = getLibrary();

  const columns = [
    "name",
    "year",
    "series",
    "purchasePrice",
    "condition",
    "notes"
  ];

  const rows = [
    columns,
    ...cars.map(car =>
      columns.map(column => car[column] ?? "")
    )
  ];

  const csv = rows
    .map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(";")
    )
    .join("\n");

  downloadFile(
    "\uFEFF" + csv,
    "hot-wheels-collection.csv",
    "text/csv;charset=utf-8"
  );
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
