import './CurrencyConverter.css'
import { useId, useState } from 'react'
import {
  CPI_U,
  CURRENCIES,
  CURRENCY_ORDER,
  LETTER_PRESETS,
  convertCurrency,
  converterStart,
  formatCompactNumber,
  formatModernUsd,
  formatUsd,
} from './currency'
import type { CurrencyCode, LetterPricePreset } from './currency'
import type { JournalEntry } from '../model'

function formatOtherIranianUnits(code: CurrencyCode, units: { toman: number; kran: number; shahi: number }) {
  if (code === 'toman') return `${formatCompactNumber(units.kran)} kran · ${formatCompactNumber(units.shahi)} shahi`
  if (code === 'kran') return `${formatCompactNumber(units.toman)} toman · ${formatCompactNumber(units.shahi)} shahi`
  return `${formatCompactNumber(units.toman)} toman · ${formatCompactNumber(units.kran)} kran`
}

/**
 * The Money section's converter. It starts on `initialCurrency` / `initialAmount` when given (a
 * currency badge, or the border swap's 14 toman), else on the Tabriz–Trabzon deal. They are only
 * where it starts: remount it (a new `key`) to apply new ones.
 */
export function CurrencyConverter({ initialCurrency, initialAmount }: { initialCurrency?: CurrencyCode; initialAmount?: number } = {}) {
  const headingId = useId()
  const amountId = useId()
  const currencyId = useId()
  const [start] = useState(() => converterStart(initialCurrency, initialAmount))
  const [amountInput, setAmountInput] = useState(String(start.amount))
  const [currency, setCurrency] = useState<CurrencyCode>(start.currency)
  const [activePresetId, setActivePresetId] = useState<string | null>(start.presetId)

  const activePreset = activePresetId ? LETTER_PRESETS.find(({ id }) => id === activePresetId) ?? null : null
  const parsedAmount = amountInput.trim() === '' ? 0 : Number(amountInput)
  const isValidAmount = amountInput.trim() === '' || (Number.isFinite(parsedAmount) && parsedAmount >= 0)
  const result = convertCurrency(isValidAmount ? parsedAmount : 0, currency, activePreset?.period)

  const selectPreset = (preset: LetterPricePreset) => {
    setAmountInput(String(preset.amount))
    setCurrency(preset.currency)
    setActivePresetId(preset.id)
  }

  const handleAmountChange = (value: string) => {
    setAmountInput(value)
    setActivePresetId(null)
  }

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency)
    setActivePresetId(null)
  }

  return (
    <section className="currency-converter" aria-labelledby={headingId}>
      <div className="converter-header">
        <h3 id={headingId}>Currency Converter</h3>
        <span>Dec 1939 – Jan 1940</span>
      </div>

      <p className="converter-label">Priced items from the letter</p>
      <div className="converter-presets" role="group" aria-label="Priced items from the letter">
        {LETTER_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="converter-preset"
            aria-pressed={activePreset?.id === preset.id}
            onClick={() => selectPreset(preset)}
          >
            <span>{preset.label}</span>
            <strong>{preset.priceLabel}</strong>
          </button>
        ))}
      </div>

      <div className="converter-inputs">
        <div className="converter-field">
          <label htmlFor={amountId}>Amount</label>
          <input
            id={amountId}
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amountInput}
            aria-invalid={!isValidAmount || undefined}
            onChange={(event) => handleAmountChange(event.target.value)}
          />
        </div>
        <div className="converter-field">
          <label htmlFor={currencyId}>Currency</label>
          <select
            id={currencyId}
            value={currency}
            onChange={(event) => handleCurrencyChange(event.target.value as CurrencyCode)}
          >
            {CURRENCY_ORDER.map((code) => (
              <option key={code} value={code}>{CURRENCIES[code].label}</option>
            ))}
          </select>
        </div>
      </div>

      {!isValidAmount && (
        <p className="converter-error" role="alert">Enter zero or a positive number.</p>
      )}

      {activePreset && (
        <p className="converter-context">{activePreset.context}</p>
      )}

      <div className="converter-output" aria-live="polite" aria-atomic="true">
        <dl className="converter-ledger">
          {result.iranianUnits && (
            <div className="converter-row">
              <dt>
                Exact Iranian units
                <small>1 toman = 10 kran/rial = 200 shahi</small>
              </dt>
              <dd>{formatOtherIranianUnits(currency, result.iranianUnits)}</dd>
            </div>
          )}

          {result.bazarganSwap && (
            <div className="converter-row">
              <dt>
                {result.bazarganSwap.label}
                <small>{result.bazarganSwap.detail}</small>
              </dt>
              <dd>{result.bazarganSwap.value}</dd>
            </div>
          )}

          <div className="converter-row">
            <dt>
              {result.currency.rateHeading}
              <small>{result.currency.rateSummary}</small>
            </dt>
            <dd>{formatUsd(result.historicalUsd)}</dd>
          </div>

          <div className="converter-row converter-row-modern">
            <dt>
              Approx. modern USD
              <small>BLS CPI-U: {result.cpiBaseLabel} ({result.cpiBaseValue.toFixed(1)}) → {result.cpiTargetLabel} ({result.cpiTargetValue.toFixed(1)})</small>
            </dt>
            <dd>{formatModernUsd(result.modernUsd)}</dd>
          </div>
        </dl>
      </div>

      <details className="converter-sources">
        <summary>Rates, sources &amp; caveats</summary>
        <p>{result.currency.caveat}</p>
        <ul>
          <li>
            <strong>Iranian rial / kran / toman:</strong> Official de facto dollar link of 17 rials per $1 from Dec 21, 1939 ({' '}
            <a href={CURRENCIES.toman.sourceUrl} target="_blank" rel="noopener noreferrer">{CURRENCIES.toman.sourceName}</a>
            ). No verified traveler cash rate exists.
          </li>
          <li>
            <strong>Turkish lira:</strong> Official base reference of 1.30 lira per $1 ({' '}
            <a href={CURRENCIES.lira.sourceUrl} target="_blank" rel="noopener noreferrer">{CURRENCIES.lira.sourceName}</a>
            ). Not a tourist or cash quote. Fritz’s one documented swap at Bazargan (Dec 23, 1939) was 14 toman for 7 Turkish lira (2 toman = 1 lira).
          </li>
          <li>
            <strong>Greek drachma:</strong> 0.7155 US cents per drachma in Jan 1940 (~139.76/$1), average of certified New York noon cable buying rates ({' '}
            <a href={CURRENCIES.drachma.sourceUrl} target="_blank" rel="noopener noreferrer">{CURRENCIES.drachma.sourceName}</a>
            ).
          </li>
          <li>
            <strong>Modern USD estimate:</strong> Scaled with{' '}
            <a href={CPI_U.sourceUrl} target="_blank" rel="noopener noreferrer">{CPI_U.sourceName}</a>{' '}
            series {CPI_U.seriesId} (Dec 1939 = 14.0; Jan 1940 = 13.9; {CPI_U.targetMonth} = {CPI_U.targetValue.toFixed(3)}). Reflects U.S. consumer purchasing power, not local 1939–40 buying power in Iran, Turkey, or Greece.
          </li>
        </ul>
      </details>
    </section>
  )
}

/** The converter under the Money section's left page, preset by the open badge, if any. */
export function MoneyConverter({ entry }: { entry?: JournalEntry }) {
  return <CurrencyConverter initialCurrency={entry?.converter?.currency} initialAmount={entry?.converter?.amount} />
}
