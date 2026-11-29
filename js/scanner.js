export async function startCamera(videoElement) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("Aparat nie jest dostępny w tej przeglądarce.");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: "environment"
    },
    audio: false
  });

  videoElement.srcObject = stream;
  await videoElement.play();

  return stream;
}

export function stopCamera(videoElement) {
  const stream = videoElement.srcObject;

  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    videoElement.srcObject = null;
  }
}

export function capturePhoto(videoElement) {
  const canvas = document.createElement("canvas");

  canvas.width = videoElement.videoWidth;
  canvas.height = videoElement.videoHeight;

  const context = canvas.getContext("2d");
  context.drawImage(videoElement, 0, 0);

  return canvas.toDataURL("image/jpeg", 0.9);
}

export function loadScannerImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Wybierz prawidłowe zdjęcie."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(
      new Error("Nie udało się odczytać zdjęcia.")
    );

    reader.readAsDataURL(file);
  });
}

export function createRecognitionSearch(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(
    `identify Hot Wheels car ${query}`
  )}`;
}
