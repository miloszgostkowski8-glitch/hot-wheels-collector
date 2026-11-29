export function validateImage(file) {
  if (!file) {
    return { valid: false, error: "Nie wybrano zdjęcia." };
  }

  if (!file.type.startsWith("image/")) {
    return { valid: false, error: "To nie jest plik graficzny." };
  }

  const maxSize = 5 * 1024 * 1024;

  if (file.size > maxSize) {
    return { valid: false, error: "Zdjęcie może mieć maksymalnie 5 MB." };
  }

  return { valid: true, error: null };
}

export function readImage(file) {
  return new Promise((resolve, reject) => {
    const validation = validateImage(file);

    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Nie udało się odczytać zdjęcia."));

    reader.readAsDataURL(file);
  });
}

export function createImagePreview(file, imageElement) {
  const validation = validateImage(file);

  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const url = URL.createObjectURL(file);
  imageElement.src = url;

  return url;
}

export function searchImages(query) {
  const text = encodeURIComponent(`Hot Wheels ${query}`);

  return `https://www.google.com/search?tbm=isch&q=${text}`;
}
