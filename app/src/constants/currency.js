export const CURRENCIES = {
  ARS: { code: 'ARS', symbol: '$', rate: 1 },
  USD: { code: 'USD', symbol: 'US$', rate: 1400 },
  EUR: { code: 'EUR', symbol: '€', rate: null },
}

export const getCurrency = (code) => CURRENCIES[code] ?? CURRENCIES.ARS
