export function formatPrice(priceCents: number, currency: string): string {
  // Whole amounts stay "$299"; anything with cents shows them, e.g. "$254.15".
  const digits = priceCents % 100 === 0 ? 0 : 2;
  const amount = (priceCents / 100).toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return currency.toLowerCase() === "usd" ? `$${amount}` : `${amount} ${currency.toUpperCase()}`;
}

export function formatTerm(intervalMonths: number): string {
  if (intervalMonths === 12) return "1 year";
  if (intervalMonths === 24) return "2 years";
  return `${intervalMonths} months`;
}
