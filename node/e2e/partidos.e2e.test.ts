import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1: el encargado carga un resultado y lo ve en los partidos del equipo', async () => {
    const partido = { fecha: 4, local: 'curupay', visitante: 'boca-unidos', golesLocal: 1, golesVisitante: 2 }

    const creado = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido),
    })
    const { id } = await creado.json()
    const res = await fetch(`${url}/equipos/curupay/partidos`)

    expect(creado.status).toBe(201)
    expect(await res.json()).toContainEqual({ id, ...partido })
  })
})
