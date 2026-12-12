# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado: resultados y partidos

- `POST /partidos`: carga un partido nuevo (`201`). Responde `400` si falta un campo o el tipo es incorrecto y `422` si hay goles negativos, un equipo inexistente o local igual a visitante.
- `GET /equipos/{id}/partidos`: partidos del equipo (local o visitante) ordenados por fecha; `404` si no existe.
- Lógica en `src/partidos.service.ts`. Spec: `specs/resultados-partidos/`.
- Probar: `npm run dev` y `POST http://localhost:3000/partidos` con el JSON de arriba (sin `id`); luego `GET /equipos/boca/partidos`.
