# Tareas: Tarjeta de resultado

**Módulo:** react
**Plan:** `plan.md`

Marcá `[x]` al terminar cada una. Orden fijo: rojo, verde, prueba humana, E2E, cierre.
Los unitarios se escriben **antes** del código (T1). Los E2E se escriben **después** del OK de la persona (T4), nunca antes.

- [ ] T1 **Rojo** (testeador): un test por criterio (CA-1, CA-2, CA-3, CA-4) en `src/components/TarjetaPartido.test.tsx`. Correr: tienen que fallar por falta de funcionalidad.
- [ ] T2 **Verde** (codeador): código mínimo en `TarjetaPartido.tsx`, `partidos.ts` y `App.tsx`. Correr: pasan los unitarios. Decir cómo probarlo a mano (menos de 5 líneas).
- [ ] T3 **Prueba humana** (persona): prueba a mano y da el OK. **PARAR hasta el OK.** Solo la persona marca esta tarea.
- [ ] T4 **E2E** (testeador): una prueba para HU-1 en `e2e/partidos.spec.ts`. Correr: pasan.
- [ ] T5 **Cierre y documentación** (codeador): agregar al `README.md` del módulo, en pocas líneas, qué hace lo nuevo y cómo probarlo. Cambiar el estado de `spec.md` a `implementada`. Resumen final: criterios e historias que pasan (menos de 8 líneas).
