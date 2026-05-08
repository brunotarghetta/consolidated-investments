import InvestmentTable from './components/InvestmentTable.jsx'
import { investments } from './data/investments.js'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-app-bg px-4 py-10 text-app-text">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-app-muted">
            Consolidado personal
          </p>
          <h1 className="text-3xl font-semibold sm:text-4xl">
            Consolidación de inversiones
          </h1>
          <p className="text-sm text-app-muted sm:text-base">
            Vista única para comparar origen, tipo, moneda y valor en pesos al
            tipo de cambio del día.
          </p>
        </header>

        <InvestmentTable items={investments} />

        <footer className="rounded-2xl border border-app-border bg-app-surface p-6 text-sm text-app-muted">
          Tipo de cambio aplicado: 1 USD = 1400 ARS. Las monedas sin tasa
          disponible muestran N/A.
        </footer>
      </div>
    </div>
  )
}

export default App
