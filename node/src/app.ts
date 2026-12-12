import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }
import { buscarPartidosDeEquipo, crearPartido, validarPartido } from './partidos.service.js'
import type { Partido, PartidoNuevo } from './partidos.service.js'

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

const STATUS_CREADO = 201
const STATUS_NO_EXISTE = 404

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const error = validarPartido(req.body, equipos)
  if (error) {
    res.status(error.status).json({ error: error.error })
    return
  }
  res.status(STATUS_CREADO).json(crearPartido(fixture, req.body as PartidoNuevo))
})

app.get('/equipos/:id/partidos', (req, res) => {
  const lista = buscarPartidosDeEquipo(fixture, equipos, req.params.id)
  if (!lista) {
    res.status(STATUS_NO_EXISTE).json({ error: 'El equipo no existe' })
    return
  }
  res.json(lista)
})
