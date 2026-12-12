# Revisión: node / resultados-partidos

Hecha por el agente `revisor`, contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/node.md`.

- **HU-1: cumplida.** La prueba el E2E `HU-1: el encargado carga un resultado...` en `e2e/partidos.e2e.test.ts`: crea curupay vs boca-unidos y lo encuentra en `GET /equipos/curupay/partidos`.
- **CA-1 a CA-4: cumplidos.** Cada uno tiene su test con el ID en el nombre, en `tests/partidos.test.ts`. CA-3 también cubre el partido pendiente 9, con goles `null`.
- **T3:** la persona dio el OK antes de que se escribiera el E2E. En git, la marca de T3 y el E2E entraron juntos en el mismo commit (`8a6df47`).
- **tasks.md:** T1 a T5 están marcadas y coinciden con lo hecho. La spec está en `implementada` y el README está actualizado.
- **Casos borde sin test:** el 400 (supuesto aceptado en la spec), el 422 por equipo inexistente y el 422 por local igual a visitante. Riesgo: CA-1 espera `id` 13 sobre un fixture en memoria compartido, así que se rompe si otro test hace antes un POST válido.
- **Código que existe solo para un test:** no hay. Sí hay código muerto: el `?? 0` de `buscarErrorDeDatos` no se ejecuta nunca, y `fixture` está exportado sin que nadie lo importe.
- **Estándares:** se cumplen. Los handlers tienen 8 líneas, ninguna función pasa de 20, hay JSDoc en las 3 funciones exportadas, no hay `any`, los status son 400/404/422 con `{ error }` y el service no importa Express. Menor: hay mensajes de error escritos directo en el código, y `'El equipo no existe'` está repetido.
- **Fuera de alcance:** nada. Aparte: `src/data/equipos.json` trae nombres reales ("Boca Juniors", "River Plate"). No es de esta tarea.
