# Resultados y partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
La API solo lista equipos. Falta cargar el resultado de un partido y consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` siempre crea un partido nuevo (`id` = máximo + 1) y responde `201` con el partido.
- 400 si falta un campo o el tipo es incorrecto (`fecha`, `golesLocal`, `golesVisitante` enteros; `local`, `visitante` texto).
- 422 si hay goles negativos, un equipo que no existe o local igual a visitante.
- `GET /equipos/:id/partidos`: partidos donde juega de local o visitante, ordenados por fecha, incluidos los pendientes (goles `null`). 404 si el equipo no existe.
- Handlers en `src/app.ts` (README); lógica en `src/partidos.service.ts` (estándar node).
- Supuesto: el 400 se valida pero no tiene criterio propio (máximo 4).

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | encargado de la liga | cargar el resultado de un partido y verlo en los partidos del equipo | tener el fixture al día |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | 12 partidos cargados | `POST /partidos` con boca vs river, fecha 4, 3 a 0 | `201` y el partido con `id` 13 |
| CA-2 | HU-1 | un body con `golesLocal: -1` | `POST /partidos` | `422` con `{ error }` |
| CA-3 | HU-1 | los partidos de ejemplo | `GET /equipos/camba-cua/partidos` | `200` con los partidos 1, 6 y 9, en ese orden |
| CA-4 | HU-1 | no existe el equipo `inexistente` | `GET /equipos/inexistente/partidos` | `404` con `{ error }` |

## Fuera de alcance
- Detectar partidos duplicados, editar o borrar partidos.
- Tabla de posiciones.
- Persistencia: los datos viven en memoria.
