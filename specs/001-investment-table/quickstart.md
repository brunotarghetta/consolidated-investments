# Quickstart: Consolidación de inversiones

## Requisitos

- Node.js LTS
- npm

## Ejecutar en local

1. Ir a la carpeta `app/`.
2. Instalar dependencias.
3. Iniciar el servidor de desarrollo de Vite.
4. Abrir la URL mostrada en la terminal.

## Qué esperar

- Se muestra una tabla de inversiones en la vista principal.
- Si no hay datos, se muestra el mensaje "No hay inversiones".
- Las inversiones en USD se convierten a pesos con tasa fija 1 USD = 1400 ARS.
- Monedas sin tasa muestran "N/A" en el valor en pesos.

## Validación manual de performance (SC-004)

1. Mantener 100 filas en el dataset de ejemplo.
2. Refrescar la vista y verificar que el render inicial se percibe en <1s.
3. Registrar el resultado aquí: **Resultado**: _pendiente_.
