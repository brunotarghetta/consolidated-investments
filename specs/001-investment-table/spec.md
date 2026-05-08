# Feature Specification: Consolidación de inversiones en tabla

**Feature Branch**: `[001-investment-table]`  
**Created**: 2026-05-08  
**Status**: Draft  
**Input**: User description: "initial setup - esta aplicacion tendra el proposito de mostrar en una tabla la consolidacion de inversiones de una persona donde cada regitro de la tabla pertenece a una fuente diferente de inversion.  La primer columna debera mostrar el Origen de inversion (Banco, comitente), luego la segunda columna debera mostrar el tipo de inversion (fondo comun de inversion, cedears, acciones, caja de ahorro, bono, etc) y la tercer columna debera mostrar la moneda de la inversion (pesos, dolares, euro,) mostrando su simbolo, luego la siguiente columna tendra el monto en la moneda origen. Finalmente las ultima columna expresara el valor de esa inversion en pesos. Si el origen de la inversion era peso, el valor de la ultima columna sera el mismo, pero si es dolar, mostrara el valor multiplicado por el tipo de cambio del dia. (por ahora simplifiquemos el tipo de cambio de esta manea: 1 dolar = 1400 pesos.)"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver consolidación en tabla (Priority: P1)

Como persona que consolida sus inversiones, quiero ver una tabla con todas mis inversiones agrupadas por origen, para comparar rápidamente el valor total de cada inversión en pesos.

**Why this priority**: Es el objetivo principal de la aplicación y entrega valor inmediato al usuario.

**Independent Test**: Se puede probar cargando una lista de inversiones y verificando que la tabla muestre las columnas y valores esperados.

**Acceptance Scenarios**:

1. **Given** una lista de inversiones con distintos orígenes y tipos, **When** accedo a la vista principal, **Then** veo una tabla con una fila por inversión y columnas para origen, tipo, moneda con símbolo, monto original y valor en pesos.
2. **Given** una inversión en pesos, **When** se renderiza la tabla, **Then** el valor en pesos coincide con el monto original.

---

### User Story 2 - Conversión de moneda (Priority: P2)

Como usuario, quiero que las inversiones en moneda extranjera se conviertan a pesos usando el tipo de cambio definido, para tener una comparación consistente.

**Why this priority**: Permite comparar inversiones en diferentes monedas en una misma referencia (pesos).

**Independent Test**: Se puede probar con una inversión en dólares y verificar que el valor en pesos sea el monto original multiplicado por la tasa definida.

**Acceptance Scenarios**:

1. **Given** una inversión en dólares con monto $100, **When** se calcula el valor en pesos, **Then** el valor mostrado es $140.000.

---

### User Story 3 - Claridad de moneda y símbolo (Priority: P3)

Como usuario, quiero ver la moneda con su símbolo correspondiente para evitar confusiones de lectura.

**Why this priority**: Reduce errores de interpretación y mejora la comprensión del dato.

**Independent Test**: Se puede probar con inversiones en pesos y dólares y confirmar que se muestran los símbolos correctos.

**Acceptance Scenarios**:

1. **Given** una inversión en pesos y otra en dólares, **When** se renderiza la tabla, **Then** las monedas se muestran como "$" y "US$" respectivamente.

---

### Edge Cases

- ¿Qué ocurre cuando no hay inversiones para mostrar? Se muestra un mensaje "No hay inversiones" y se oculta la tabla.
- ¿Cómo se muestra una inversión con moneda sin tasa de conversión disponible? Se muestra "N/A" en el valor en pesos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST mostrar una tabla con una fila por inversión.
- **FR-002**: El sistema MUST incluir columnas de origen de inversión, tipo de inversión, moneda con símbolo, monto en moneda de origen y valor en pesos.
- **FR-003**: El sistema MUST mantener el valor en pesos igual al monto original cuando la moneda es pesos.
- **FR-004**: El sistema MUST convertir inversiones en dólares a pesos usando el tipo de cambio definido para el día.
- **FR-006**: El sistema MUST mostrar "N/A" en el valor en pesos cuando la moneda no tiene tasa de conversión definida.
- **FR-007**: El sistema MUST mostrar el mensaje "No hay inversiones" y ocultar la tabla cuando no existan registros.
- **FR-005**: El sistema MUST mostrar el símbolo de moneda correspondiente al tipo de moneda.
- **FR-008**: El sistema MUST usar los símbolos: ARS "$", USD "US$", EUR "€".
- **FR-009**: El sistema MUST mostrar el valor en pesos con 2 decimales.

### Key Entities *(include if feature involves data)*

- **Inversión**: Registro con origen, tipo, moneda, monto y valor convertido en pesos.
- **Tipo de cambio**: Conjunto de tasas por moneda para convertir a pesos.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las inversiones cargadas se muestran en una única tabla con las columnas definidas.
- **SC-002**: Las conversiones de USD a pesos se calculan correctamente en el 100% de los casos con tasa definida.
- **SC-003**: Un usuario puede identificar la moneda y su símbolo en menos de 5 segundos por fila.
- **SC-004**: La tabla se renderiza en menos de 1 segundo con hasta 100 registros.
- **SC-005**: Los valores en pesos se muestran con 2 decimales en el 100% de las filas.

## Assumptions

- Los usuarios tienen acceso a una lista de inversiones previamente cargada o definida por el sistema.
- Para el MVP, la única tasa fija disponible es USD=1400 pesos; otras monedas requieren una tasa configurada para convertir a pesos.
- No se requiere agrupación ni totales en esta primera versión.
- El alcance inicial no incluye edición de inversiones desde la interfaz.

## Clarifications

### Session 2026-05-08

- Q: ¿Cómo se muestra una inversión con moneda sin tasa de conversión disponible? → A: Mostrar "N/A" en el valor en pesos.
- Q: ¿Qué se muestra cuando no hay inversiones? → A: Mostrar "No hay inversiones" y ocultar la tabla.
- Q: ¿Qué símbolos de moneda se deben usar? → A: ARS "$", USD "US$", EUR "€".
- Q: ¿Cómo se redondea el valor en pesos? → A: Mostrar 2 decimales.
