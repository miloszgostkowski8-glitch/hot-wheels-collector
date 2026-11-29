export function estimateValue(car) {
  const prices = car.priceHistory || [];

  if (prices.length > 0) {
    const validPrices = prices
      .map(item => Number(item.price))
      .filter(price => Number.isFinite(price) && price > 0);

    if (validPrices.length > 0) {
      const average = validPrices.reduce((a, b) => a + b, 0)
        / validPrices.length;

      return {
        value: Number(average.toFixed(2)),
        minimum: Math.min(...validPrices),
        maximum: Math.max(...validPrices),
        source: "Średnia z zapisanych cen",
        verified: false
      };
    }
  }

  return {
    value: null,
    minimum: null,
    maximum: null,
    source: "Brak wystarczających danych",
    verified: false
  };
}

export function addPriceRecord(car, price, date = new Date()) {
  const amount = Number(price);

  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  const history = Array.isArray(car.priceHistory)
    ? [...car.priceHistory]
    : [];

  history.push({
    price: amount,
    date: new Date(date).toISOString()
  });

  return {
    ...car,
    priceHistory: history
  };
}

export function getPriceHistory(car) {
  return [...(car.priceHistory || [])].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
}

export function comparePrices(first, second) {
  const a = Number(first);
  const b = Number(second);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return null;
  }

  return Number((a - b).toFixed(2));
  }
