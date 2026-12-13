# Tarjeta de resultado

**Módulo:** react
**Estado:** implementada

## Problema
La portada solo lista equipos. Se quiere ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- Componente `src/components/TarjetaPartido.tsx` (props `partido`, `equipos`), mostrado en `src/App.tsx`.
- Cálculo del resultado en `src/partidos.ts` (estándar react: lógica pura aparte). Excepción: 3 archivos de código.
- La tarjeta muestra la fecha, los nombres de los equipos y el marcador `2 - 1`.
- Ganador: nombre en `<strong>` y el texto "Ganó <nombre>". Empate: "Empate". Goles `null`: "Por jugar", sin marcador.
- Cada tarjeta es un `<article aria-label="Local vs Visitante">` dentro de `<ul aria-label="Partidos">`.
- Se muestran los 12 partidos en el orden del JSON, debajo de los equipos.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha de la liga | ver cada partido en una tarjeta | saber de un vistazo quién ganó |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el partido 1 (camba-cua 2, river 1) | se renderiza la tarjeta | muestra "Camba Cuá FC", "River Plate" y "2 - 1" |
| CA-2 | HU-1 | el partido 1 | se renderiza la tarjeta | muestra "Ganó Camba Cuá FC" |
| CA-3 | HU-1 | el partido 2 (mandiyu 1, boca 1) | se renderiza la tarjeta | muestra "Empate" |
| CA-4 | HU-1 | el partido 9 (sin jugar) | se renderiza la tarjeta | muestra "Por jugar" y ningún marcador |

## Fuera de alcance
- Filtros, agrupado por fecha, orden distinto al del JSON.
- Tabla de posiciones.
- Estilos más allá de la negrita del ganador.
