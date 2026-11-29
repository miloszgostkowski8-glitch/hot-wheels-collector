import { exportAllData, saveData } from "./storage.js";

export function createBackup() {
  const backup = {
    app: "HOT WHEELS COLLECTOR",
    version: 1,
    createdAt: new Date().toISOString(),
    data: exportAllData()
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "hot-wheels-backup.json";
  link.click();

  URL.revokeObjectURL(url);

  return true;
}

export function restoreBackup(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("Nie wybrano kopii zapasowej."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result);

        if (
          backup.app !== "HOT WHEELS COLLECTOR" ||
          !backup.data ||
          typeof backup.data !== "object"
        ) {
          throw new Error("Nieprawidłowa kopia zapasowa.");
        }

        Object.entries(backup.data).forEach(([key, value]) => {
          saveData(key, value);
        });

        resolve(true);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Nie udało się odczytać pliku."));
    };

    reader.readAsText(file);
  });
    }
