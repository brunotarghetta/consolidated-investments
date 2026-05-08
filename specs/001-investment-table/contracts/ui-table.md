# UI Contract: Tabla de inversiones

## Columnas

1. **Origen** (string)
2. **Tipo** (string)
3. **Moneda** (símbolo + código si aplica)
4. **Monto (moneda origen)** (number, 2 decimales si aplica)
5. **Valor en pesos** (number con 2 decimales o "N/A")

## Estados

- **Normal**: tabla visible con filas.
- **Vacío**: mostrar "No hay inversiones" y ocultar la tabla.
- **Sin tasa**: valor en pesos muestra "N/A".

## Formato

- Moneda ARS: "$"
- Moneda USD: "US$"
- Moneda EUR: "€"
