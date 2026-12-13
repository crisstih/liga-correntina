# Revisión: react / tarjeta-partido

Hecha por el agente `revisor`, contra `spec.md`, `plan.md`, `tasks.md`, `docs/estandares/general.md` y `docs/estandares/react.md`.

- **HU-1: cumplida.** La prueba `e2e/partidos.spec.ts` ("HU-1: ..."): cuenta 12 tarjetas dentro de la lista "Partidos" y verifica "2 - 1" y "Ganó Camba Cuá FC".
- **CA-1 a CA-4: cumplidos.** Cada uno tiene su test con el mismo nombre en `src/components/TarjetaPartido.test.tsx`.
- **T3 y tareas:** la persona dio el OK antes de que se escribiera el E2E. En git, la marca de T3 y el E2E entraron juntos (`c4e6aff`). T1 a T5 están marcadas y la spec está en `implementada`.
- **Incumple el estándar react:** `src/partidos.ts` (`resultadoDe`) no tiene test propio (falta `src/partidos.test.ts`).
- **Casos borde sin test:** la victoria del visitante, el `<strong>` del ganador, que nadie vaya en negrita en el empate y el fallback de `nombreDe` cuando el id no existe.
- **Fuera de alcance:** `className="tarjeta-partido"` no tiene estilos y conviene quitarlo. El `?? id` de `nombreDe` es un comportamiento que la spec no pide. No hay código que exista solo para hacer pasar un test.
- **Estándares que se cumplen:** el componente tiene 30 líneas y 2 props, usa `article` con `aria-label`, el ganador se indica con negrita y con texto, usa `import type`, `key={partido.id}`, no hay `any` y hay JSDoc. Menor: los ternarios anidados se leerían mejor como un mapa de textos.
