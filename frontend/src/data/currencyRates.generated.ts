// Generated from official central-bank reference rates.
// ECB — EUR, GBP, CHF, PLN, RON, TRY; NBU — UAH; NBM — MDL.
// A currency falls back to Exchange Rate API only when its own source is unavailable.
export const generatedRatesToUSD = {
  USD: 1,
  EUR: 0.93170595,
  GBP: 0.77969813,
  CHF: 0.86844312,
  PLN: 4.16053294,
  RON: 4.98117954,
  TRY: 51.25044256,
  UAH: 45.3259,
  MDL: 18.7336,
} as const;

export const generatedRateProvenance = {
  EUR: { provider: 'ecb', date: '2026-12-15', fallback: false },
  GBP: { provider: 'ecb', date: '2026-12-15', fallback: false },
  CHF: { provider: 'ecb', date: '2026-12-15', fallback: false },
  PLN: { provider: 'ecb', date: '2026-12-15', fallback: false },
  RON: { provider: 'ecb', date: '2026-12-15', fallback: false },
  TRY: { provider: 'ecb', date: '2026-12-15', fallback: false },
  UAH: { provider: 'nbu', date: '2026-12-16', fallback: false },
  MDL: { provider: 'bnm', date: '2026-12-16', fallback: false },
} as const;

export const generatedRateSources = {
  bnm: { label: "National Bank of Moldova", url: 'https://www.bnm.md/en/content/official-exchange-rates', date: '2026-12-16', fallback: false },
  ecb: { label: "European Central Bank", url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html', date: '2026-12-15', fallback: false },
  nbu: { label: "National Bank of Ukraine", url: 'https://bank.gov.ua/ua/markets/exchangerates', date: '2026-12-16', fallback: false },
} as const;

export const generatedRatesDate = '2026-12-15';
