# Plan: Resultados y partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/partidos.service.ts` (lógica: validar, crear partido, listar partidos de un equipo).
- `src/app.ts` (solo los dos handlers, ≤ 10 líneas cada uno). Excepción a "un archivo": la pide el estándar node.

## Enfoque
- El service recibe el `fixture` en memoria y la lista de equipos; no importa Express.
- `validarPartido` devuelve el status y mensaje de error (400 o 422) o nada si es válido.
- `crearPartido` asigna `id` = máximo + 1 y lo agrega al fixture.
- `buscarPartidosDeEquipo` filtra por local o visitante y ordena por fecha; `null` si el equipo no existe.

## Estándares que aplican
- Handler ≤ 10 líneas, funciones ≤ 20 líneas, JSDoc en funciones exportadas, sin `any`.
- Errores `{ "error": "..." }`; 400 formato, 404 no existe, 422 datos inválidos.

## Riesgos y casos borde
- Los tests comparten el fixture en memoria: CA-1 usa equipos (boca, river) distintos de CA-3 (camba-cua).
- Partidos pendientes con goles `null` aparecen en el listado.
