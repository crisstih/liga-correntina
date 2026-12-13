# Revisión de la actividad SDD

Fork de `felix-toledo/liga-correntina`. Se hizo el módulo **node** y, como pide la consigna, también **react**.
Cada tarea siguió la skill `sdd-mini`: grill, spec aprobada, tests en rojo, verde, prueba humana, E2E, cierre y revisión del agente `revisor`.

| Módulo | Tarea | Spec | Revisión | Resultado |
|---|---|---|---|---|
| node | Resultados y partidos (`POST /partidos`, `GET /equipos/:id/partidos`) | [spec](node/specs/resultados-partidos/spec.md) | [revision.md](node/specs/resultados-partidos/revision.md) | HU-1 y CA-1…CA-4 cumplidos |
| react | Tarjeta de resultado (`TarjetaPartido`) | [spec](react/specs/tarjeta-partido/spec.md) | [revision.md](react/specs/tarjeta-partido/revision.md) | HU-1 y CA-1…CA-4 cumplidos |

## Estándares personalizados
- `docs/estandares/node.md`: handler de 10 líneas como máximo, lógica en `src/<recurso>.service.ts`, JSDoc en las funciones exportadas, 422 para datos inválidos.
- `docs/estandares/react.md`: componente de 40 líneas y 3 props como máximo, accesibilidad (elemento semántico y estado no indicado solo con color), lógica pura en `src/<tema>.ts` con JSDoc y test propio.

## Hallazgos pendientes del revisor
- node: faltan tests del 400, del 422 por equipo inexistente y del 422 por local igual a visitante. Hay un `?? 0` que no se usa y mensajes de error escritos directo en el código.
- react: falta `src/partidos.test.ts`, que pide el estándar. Faltan tests de casos borde (victoria del visitante, negrita). Sobra un `className` sin estilos.

## Cómo correrlo
- node: `cd node`, `npm test`, `npm run e2e`.
- react: `cd react`, `npm test`, `npm run e2e` (necesita `npx playwright install chromium`).
