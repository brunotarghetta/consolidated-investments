import {
  computeValueInPesos,
  formatAmount,
  formatCurrencyLabel,
  formatValueInPesos,
} from '../utils/formatters.js'

const tableHeaders = [
  'Origen de inversión',
  'Tipo de inversión',
  'Moneda',
  'Monto (moneda origen)',
  'Valor en pesos',
]

const valueClassName = (value) =>
  value === null ? 'text-app-muted' : 'text-app-text'

export default function InvestmentTable({ items }) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-app-border bg-app-surface p-10 text-center shadow-card">
        <p className="text-sm font-medium text-app-muted">No hay inversiones</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-app-border bg-app-surface shadow-card">
      <table className="min-w-full divide-y divide-app-border text-left text-sm">
        <thead className="bg-app-bg/60 text-xs uppercase tracking-wide text-app-muted">
          <tr>
            {tableHeaders.map((header) => (
              <th key={header} scope="col" className="px-6 py-4">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-app-border">
          {items.map((investment) => {
            const valueInPesos = computeValueInPesos(investment)

            return (
              <tr key={investment.id} className="hover:bg-app-bg/40">
                <td className="px-6 py-4 font-medium text-app-text">
                  {investment.origin}
                </td>
                <td className="px-6 py-4 text-app-muted">{investment.type}</td>
                <td className="px-6 py-4 text-app-muted">
                  {formatCurrencyLabel(investment.currency)}
                </td>
                <td className="px-6 py-4 text-app-text">
                  {formatAmount(investment.amount)}
                </td>
                <td className={`px-6 py-4 ${valueClassName(valueInPesos)}`}>
                  {formatValueInPesos(investment)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
