import { getCurrency } from '../constants/currency.js'

const numberFormatter = new Intl.NumberFormat('es-AR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatAmount = (value) => numberFormatter.format(value)

export const formatCurrencyLabel = (code) => {
  const currency = getCurrency(code)
  return `${currency.symbol}`
}

export const computeValueInPesos = (investment) => {
  const currency = getCurrency(investment.currency)

  if (currency.rate === null) {
    return null
  }

  return investment.amount * currency.rate
}

export const formatValueInPesos = (investment) => {
  const value = computeValueInPesos(investment)
  return value === null ? 'N/A' : formatAmount(value)
}
