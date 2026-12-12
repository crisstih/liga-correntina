import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('POST /partidos', () => {
  it('CA-1: carga un resultado válido y responde 201 con id 13', async () => {
    const partido = { fecha: 4, local: 'boca', visitante: 'river', golesLocal: 3, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 13, ...partido })
  })

  it('CA-2: rechaza goles negativos con 422', async () => {
    const partido = { fecha: 4, local: 'alvear', visitante: 'curupay', golesLocal: -1, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(422)
    expect(res.body).toHaveProperty('error')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3: devuelve los partidos de camba-cua ordenados por fecha', async () => {
    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((p: { id: number }) => p.id)).toEqual([1, 6, 9])
  })

  it('CA-4: responde 404 si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/inexistente/partidos')

    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
  })
})
