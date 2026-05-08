# Data Model: Consolidación de inversiones

## Entity: Inversión

- **id**: string (opcional para el MVP)
- **origen**: string (Banco, Comitente, etc.)
- **tipo**: string (FCI, Cedears, Acciones, Caja de ahorro, Bono, etc.)
- **moneda**: enum { ARS, USD, EUR }
- **simboloMoneda**: string ("$", "US$", "€")
- **montoOrigen**: number
- **tasaCambio**: number | null (USD=1400, ARS=1, EUR=null si no hay tasa)
- **valorEnPesos**: number | null (montoOrigen * tasaCambio, null si no hay tasa)

## Reglas

- Si moneda = ARS → tasaCambio = 1 y valorEnPesos = montoOrigen.
- Si moneda = USD → tasaCambio = 1400 y valorEnPesos = montoOrigen * 1400.
- Si moneda = EUR → tasaCambio = null y valorEnPesos = null (mostrar "N/A").
- Formato de visualización: valorEnPesos con 2 decimales.
