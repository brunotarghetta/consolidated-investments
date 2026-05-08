# Research: Consolidación de inversiones en tabla

## Decisiones

### Conversión de moneda
- **Decision**: USD se convierte con tasa fija 1 USD = 1400 ARS; otras monedas sin tasa muestran "N/A".
- **Rationale**: Simplifica el MVP y evita valores incorrectos.
- **Alternatives considered**: Tasa dinámica por API externa (fuera de alcance inicial).

### Símbolos de moneda
- **Decision**: ARS "$", USD "US$", EUR "€".
- **Rationale**: Convenciones comunes que reducen ambigüedad.
- **Alternatives considered**: Prefijos largos (ARS$, USD$) o símbolos idénticos.

### Estado vacío
- **Decision**: Mostrar mensaje "No hay inversiones" y ocultar la tabla.
- **Rationale**: Claridad inmediata para el usuario.
- **Alternatives considered**: Tabla vacía o fila "Sin datos".

### Formato de valores
- **Decision**: Mostrar el valor en pesos con 2 decimales.
- **Rationale**: Estándar financiero y consistente con la lectura rápida.
- **Alternatives considered**: Sin decimales o sin redondeo.

### Estilo visual
- **Decision**: Tailwind CSS con tokens de color estilo VS Code.
- **Rationale**: Consistencia visual y fácil mantenimiento.
- **Alternatives considered**: CSS manual por componente.
