export type CurrencyCode = 'toman' | 'kran' | 'shahi' | 'lira' | 'drachma' | 'usd'
export type RatePeriod = 'dec-1939' | 'jan-1940'

export const KRAN_PER_TOMAN = 10
export const SHAHI_PER_KRAN = 20
export const SHAHI_PER_TOMAN = KRAN_PER_TOMAN * SHAHI_PER_KRAN
export const TOMAN_PER_LIRA_BAZARGAN = 2

export const CPI_U = {
  seriesId: 'CUUR0000SA0',
  sourceName: 'U.S. Bureau of Labor Statistics (CPI-U, not seasonally adjusted)',
  sourceUrl: 'https://data.bls.gov/timeseries/CUUR0000SA0?years_option=all_years',
  targetMonth: 'Nov 2026',
  targetValue: 336.040,
  base: {
    'dec-1939': { label: 'Dec 1939', value: 14.0 },
    'jan-1940': { label: 'Jan 1940', value: 13.9 },
  },
} as const

export interface CurrencyMeta {
  code: CurrencyCode
  label: string
  shortLabel: string
  usdPerUnit: number
  defaultPeriod: RatePeriod
  rateHeading: string
  rateSummary: string
  sourceName: string
  sourceUrl: string
  caveat: string
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  toman: {
    code: 'toman',
    label: 'Iranian toman (10 kran / rials)',
    shortLabel: 'toman',
    usdPerUnit: 10 / 17,
    defaultPeriod: 'dec-1939',
    rateHeading: 'Official Dec 1939 USD',
    rateSummary: '1.7 toman / $1 official de facto link (from Dec 21, 1939)',
    sourceName: 'League of Nations Statistical Year-book 1939–40, table 101',
    sourceUrl: 'https://digital.nls.uk/league-of-nations/archive/191304662?mode=transcription',
    caveat: 'Official de facto dollar link from Dec 21, 1939 (17 rials/$1); British consular reports note cash-market rates were far weaker and no verified traveler rate exists.',
  },
  kran: {
    code: 'kran',
    label: 'Iranian kran / rial',
    shortLabel: 'kran',
    usdPerUnit: 1 / 17,
    defaultPeriod: 'dec-1939',
    rateHeading: 'Official Dec 1939 USD',
    rateSummary: '17 rials/kran / $1 official de facto link (from Dec 21, 1939)',
    sourceName: 'League of Nations Statistical Year-book 1939–40, table 101',
    sourceUrl: 'https://digital.nls.uk/league-of-nations/archive/191304662?mode=transcription',
    caveat: 'Rial legally replaced the qerān (kran) at face value in 1931, though Fritz still wrote “Kran.” Official Dec 21 link; cash-market rates differed sharply.',
  },
  shahi: {
    code: 'shahi',
    label: 'Iranian shahi (1/20 kran)',
    shortLabel: 'shahi',
    usdPerUnit: 1 / (17 * SHAHI_PER_KRAN),
    defaultPeriod: 'dec-1939',
    rateHeading: 'Official Dec 1939 USD',
    rateSummary: '340 shahi / $1 via official 17 rials/$1 link (from Dec 21, 1939)',
    sourceName: 'League of Nations Statistical Year-book 1939–40, table 101',
    sourceUrl: 'https://digital.nls.uk/league-of-nations/archive/191304662?mode=transcription',
    caveat: 'Traditional accounting unit (20 shahi = 1 kran; 200 shahi = 1 toman). Official Dec 21 dollar link only, not a cash-market rate.',
  },
  lira: {
    code: 'lira',
    label: 'Turkish lira',
    shortLabel: 'Turkish lira',
    usdPerUnit: 1 / 1.3,
    defaultPeriod: 'jan-1940',
    rateHeading: 'Official Jan 1940 USD',
    rateSummary: '1.30 lira / $1 official base rate illustration (Dec 1939)',
    sourceName: 'Foreign Relations of the United States, 1939, vol. IV, doc. 939',
    sourceUrl: 'https://history.state.gov/historicaldocuments/frus1939v04/d939',
    caveat: 'Official base rate reference only, not a tourist or cash exchange quote; the Federal Reserve published no certified New York cable rate for Turkey after Sept 2, 1939.',
  },
  drachma: {
    code: 'drachma',
    label: 'Greek drachma',
    shortLabel: 'drachmas',
    usdPerUnit: 0.007155,
    defaultPeriod: 'jan-1940',
    rateHeading: 'Official Jan 1940 USD',
    rateSummary: '0.7155¢ / drachma (~139.76/$1) NY noon cable buying avg (Jan 1940)',
    sourceName: 'Federal Reserve Bulletin, March 1940, p. 266',
    sourceUrl: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1940s/frb_031940.pdf#page=84',
    caveat: 'January 1940 New York certified cable buying average (Dec 1939 was 0.7157¢); not proof of what an Athens or Piraeus exchange booth paid.',
  },
  usd: {
    code: 'usd',
    label: 'U.S. dollar (1939–40)',
    shortLabel: '1939–40 USD',
    usdPerUnit: 1,
    defaultPeriod: 'jan-1940',
    rateHeading: 'Historical Jan 1940 USD',
    rateSummary: 'Face value in Jan 1940 U.S. dollars',
    sourceName: 'U.S. Bureau of Labor Statistics CPI-U (CUUR0000SA0)',
    sourceUrl: CPI_U.sourceUrl,
    caveat: 'Fritz carried U.S. dollars and used them at Piraeus when his Greek money ran out.',
  },
}

export const CURRENCY_ORDER: CurrencyCode[] = ['toman', 'kran', 'shahi', 'lira', 'drachma', 'usd']

export interface LetterPricePreset {
  id: string
  label: string
  priceLabel: string
  amount: number
  currency: CurrencyCode
  period: RatePeriod
  context: string
}

export const LETTER_PRESETS: LetterPricePreset[] = [
  {
    id: 'qazvin-borscht',
    label: 'Borscht & tea, Qazvin',
    priceLabel: '8 kran',
    amount: 8,
    currency: 'kran',
    period: 'dec-1939',
    context: 'Grand Hotel stop in Qazvin (Dec 19, 1939) — 8 kran for the meal, not explicitly stated as per person.',
  },
  {
    id: 'khoy-socks',
    label: 'Wool socks, Khoy (pair)',
    priceLabel: '3 kran',
    amount: 3,
    currency: 'kran',
    period: 'dec-1939',
    context: 'Khoy bazaar (Dec 1939) — 3 kran per pair for thick, colourful wool slipper-socks.',
  },
  {
    id: 'tabriz-deal',
    label: 'Tabriz–Trabzon deal',
    priceLabel: '130 toman',
    amount: 130,
    currency: 'toman',
    period: 'dec-1939',
    context: 'Transport arrangement in Tabriz with Abdil (Dec 1939) — paid for the trip to Trabzon, never completed past Karaköse.',
  },
  {
    id: 'impression-trays',
    label: '4 impression trays',
    priceLabel: '4.50 lira',
    amount: 4.5,
    currency: 'lira',
    period: 'jan-1940',
    context: 'Erzurum (Jan 1940) — Strauss sold four dental impression trays together for 4.50 Turkish lira.',
  },
  {
    id: 'erzurum-rail',
    label: 'Erzurum rail (each)',
    priceLabel: '17.50 lira',
    amount: 17.5,
    currency: 'lira',
    period: 'jan-1940',
    context: 'Erzurum to Istanbul (Jan 1940) — 17.50 Turkish lira per person, plus 1.50 lira per 10 kg of baggage over 50 kg.',
  },
  {
    id: 'istanbul-fine',
    label: 'Court fine (waived)',
    priceLabel: '25 lira',
    amount: 25,
    currency: 'lira',
    period: 'jan-1940',
    context: 'Istanbul court hearing (Jan 1940) — 25-lira fine (with 14 days jail) remitted for a first offense; not actually paid.',
  },
]

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === 'string' && (CURRENCY_ORDER as string[]).includes(value)
}

/** With nothing preset, the converter opens on the borscht and tea in Qazvin. */
export const DEFAULT_PRESET = LETTER_PRESETS[0]

/**
 * Where the converter starts. With no (or an unknown) currency it opens on the default letter
 * price. A currency on its own starts at 1 of it; with an amount, at that amount. A start that
 * matches one of the letter's priced items selects that item too.
 */
export function converterStart(initialCurrency?: unknown, initialAmount?: unknown): { amount: number; currency: CurrencyCode; presetId: string | null } {
  if (!isCurrencyCode(initialCurrency)) return { amount: DEFAULT_PRESET.amount, currency: DEFAULT_PRESET.currency, presetId: DEFAULT_PRESET.id }
  const amount = typeof initialAmount === 'number' && Number.isFinite(initialAmount) && initialAmount >= 0 ? initialAmount : 1
  const preset = LETTER_PRESETS.find((item) => item.currency === initialCurrency && item.amount === amount)
  return { amount, currency: initialCurrency, presetId: preset?.id ?? null }
}

export interface ConversionResult {
  amount: number
  currency: CurrencyMeta
  period: RatePeriod
  iranianUnits: { toman: number; kran: number; shahi: number } | null
  bazarganSwap: { label: string; detail: string; value: string } | null
  historicalUsd: number
  modernUsd: number
  cpiBaseLabel: string
  cpiBaseValue: number
  cpiTargetLabel: string
  cpiTargetValue: number
}

export function isIranianCurrency(code: CurrencyCode): boolean {
  return code === 'toman' || code === 'kran' || code === 'shahi'
}

export function convertCurrency(amount: number, code: CurrencyCode, period?: RatePeriod): ConversionResult {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0
  const meta = CURRENCIES[code]
  const resolvedPeriod = period ?? meta.defaultPeriod
  const cpiBase = CPI_U.base[resolvedPeriod]

  let iranianUnits: ConversionResult['iranianUnits'] = null
  let bazarganSwap: ConversionResult['bazarganSwap'] = null

  if (isIranianCurrency(code)) {
    const toman = code === 'toman' ? safeAmount : code === 'kran' ? safeAmount / KRAN_PER_TOMAN : safeAmount / SHAHI_PER_TOMAN
    const kran = toman * KRAN_PER_TOMAN
    const shahi = toman * SHAHI_PER_TOMAN
    iranianUnits = { toman, kran, shahi }
    const liraAtSwap = toman / TOMAN_PER_LIRA_BAZARGAN
    bazarganSwap = {
      label: 'Fritz’s Bazargan swap',
      detail: 'Dec 23, 1939 cash swap: 2 toman = 1 lira',
      value: `${formatDecimal(liraAtSwap)} Turkish lira`,
    }
  } else if (code === 'lira') {
    const tomanAtSwap = safeAmount * TOMAN_PER_LIRA_BAZARGAN
    const kranAtSwap = tomanAtSwap * KRAN_PER_TOMAN
    bazarganSwap = {
      label: 'Fritz’s Bazargan swap',
      detail: 'Dec 23, 1939 cash swap: 1 lira = 2 toman',
      value: `${formatCompactNumber(tomanAtSwap)} toman (${formatCompactNumber(kranAtSwap)} kran)`,
    }
  }

  const historicalUsd = safeAmount * meta.usdPerUnit
  const modernUsd = historicalUsd * (CPI_U.targetValue / cpiBase.value)

  return {
    amount: safeAmount,
    currency: meta,
    period: resolvedPeriod,
    iranianUnits,
    bazarganSwap,
    historicalUsd,
    modernUsd,
    cpiBaseLabel: cpiBase.label,
    cpiBaseValue: cpiBase.value,
    cpiTargetLabel: CPI_U.targetMonth,
    cpiTargetValue: CPI_U.targetValue,
  }
}

export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return '0'
  const rounded = Math.round(value * 1000) / 1000
  return rounded.toLocaleString('en-US', { maximumFractionDigits: Number.isInteger(rounded) ? 0 : 3 })
}

export function formatDecimal(value: number): string {
  if (!Number.isFinite(value)) return '0.00'
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function formatUsd(value: number): string {
  if (!Number.isFinite(value)) return '$0.00'
  if (value > 0 && value < 0.01) {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })}`
  }
  return `$${formatDecimal(value)}`
}

export function formatModernUsd(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '~$0'
  if (value < 10) return `~$${formatDecimal(value)}`
  return `~$${Math.round(value).toLocaleString('en-US')}`
}
