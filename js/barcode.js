export function normalizeBarcode(value) {
  return String(value || "").replace(/\D/g, "");
}

export function isValidBarcode(value) {
  const code = normalizeBarcode(value);

  if (![8, 12, 13, 14].includes(code.length)) {
    return false;
  }

  const digits = code.split("").map(Number);
  const checkDigit = digits.pop();

  let sum = 0;

  for (let i = 0; i < digits.length; i++) {
    const positionFromRight = digits.length - 1 - i;
    const multiplier = positionFromRight % 2 === 0 ? 3 : 1;

    sum += digits[i] * multiplier;
  }

  return (10 - (sum % 10)) % 10 === checkDigit;
}

export function createBarcodeSearchUrl(value) {
  const code = normalizeBarcode(value);

  return `https://www.google.com/search?q=${encodeURIComponent(
    `Hot Wheels barcode ${code}`
  )}`;
}

export function getBarcodeDetails(value) {
  const code = normalizeBarcode(value);

  return {
    code,
    valid: isValidBarcode(code),
    searchUrl: createBarcodeSearchUrl(code)
  };
}
