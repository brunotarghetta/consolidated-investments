# Consolidated Investments Constitution

## Core Principles

### I. Código limpio y legible
Cada cambio debe ser claro, pequeño y fácil de mantener. Prefiere nombres explícitos, funciones cortas y responsabilidades únicas. Evita duplicación y comenta solo para aportar contexto no evidente. Cualquier complejidad extra debe estar justificada.

### II. Simplicidad primero
Aplica YAGNI y KISS. Implementa solo lo necesario para el objetivo actual. Si hay múltiples opciones, elige la más simple y con menor superficie de mantenimiento.

### III. UX responsiva y accesible
La interfaz debe adaptarse a móviles, tablets y desktop. Usa layouts fluidos, tipografía escalable, estados de interacción claros y contraste suficiente. Mantén tiempos de carga y respuesta bajos.

### IV. Dependencias mínimas
Evita agregar librerías si puede resolverse con capacidades nativas o utilidades existentes. Cada dependencia nueva requiere una razón clara de valor y un plan de mantenimiento.

### V. Consistencia visual
Mantén una identidad visual coherente. Usa el sistema de diseño (Tailwind) de forma consistente y evita estilos ad-hoc que rompan la armonía del UI.

## Stack y restricciones técnicas
- Frontend obligatorio: React + Vite.
- Estilos: Tailwind CSS como solución principal.
- Mantener compatibilidad con navegadores modernos.
- Evitar dependencias pesadas que repliquen capacidades ya presentes.

## Calidad y entrega
- Cada cambio debe mantener el código limpio y coherente con los principios.
- Prefiere componentes pequeños, reutilizables y bien tipados.
- Antes de publicar, validar que el UI se comporta correctamente en tamaños móviles y desktop.

## Governance
Esta constitución tiene prioridad sobre otras prácticas. Cualquier cambio requiere documentación, justificación y revisión. Todas las contribuciones deben verificar cumplimiento de principios, stack y UX responsiva.

**Version**: 1.0.0 | **Ratified**: 2026-05-08 | **Last Amended**: 2026-05-08
