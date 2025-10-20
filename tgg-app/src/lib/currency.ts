export type SupportedCurrency = 'MAD' | 'EUR';

// amountMinor: integer in minor units (cents for EUR, santimat for MAD)
export function formatMoney(amountMinor: number, currency: SupportedCurrency): string {
  const amountMajor = toMajor(amountMinor, currency);
  const formatter = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol',
    maximumFractionDigits: currency === 'MAD' ? 2 : 2,
    minimumFractionDigits: currency === 'MAD' ? 2 : 2,
  });
  return formatter.format(amountMajor);
}

export function toMajor(amountMinor: number, currency: SupportedCurrency): number {
  const factor = currency === 'EUR' ? 100 : 100; // both 2 decimals for display
  return roundMoney(amountMinor / factor, currency);
}

export function toMinor(amountMajor: number, currency: SupportedCurrency): number {
  const factor = currency === 'EUR' ? 100 : 100;
  return Math.round(roundMoney(amountMajor, currency) * factor);
}

// Commercial rounding: round half up to 2 decimals for both MAD/EUR display
export function roundMoney(amountMajor: number, _currency: SupportedCurrency): number {
  return Math.round(amountMajor * 100) / 100;
}


