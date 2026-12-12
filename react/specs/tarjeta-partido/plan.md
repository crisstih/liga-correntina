# Plan: Tarjeta de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` (principal).
- `src/partidos.ts`: `resultadoDe(partido)` → ganador, empate o pendiente (lógica pura, exigida por el estándar).
- `src/App.tsx`: solo renderiza la lista de tarjetas.

## Enfoque
- `resultadoDe` devuelve `'local' | 'visitante' | 'empate' | 'pendiente'`.
- La tarjeta busca los nombres en `equipos`, arma el marcador y el texto del resultado según `resultadoDe`.
- El ganador va en `<strong>`, y el resultado también se dice con texto.

## Estándares que aplican
- Componente ≤ 40 líneas, ≤ 3 props, `article` con `aria-label`, `key` por `id`.
- `import type` para tipos; JSDoc de una línea en `resultadoDe`.
- Tests con Testing Library por rol o texto, al lado del componente.

## Riesgos y casos borde
- Goles `null` (partido pendiente): sin marcador.
- Empate: nadie en negrita.
