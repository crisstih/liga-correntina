export type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

export type PartidoNuevo = Omit<Partido, 'id'>

export type ErrorValidacion = { status: number; error: string }

type Equipo = { id: string }

const STATUS_FORMATO_INVALIDO = 400
const STATUS_DATOS_INVALIDOS = 422
const CAMPOS_ENTEROS = ['fecha', 'golesLocal', 'golesVisitante'] as const
const CAMPOS_TEXTO = ['local', 'visitante'] as const

function tieneFormatoValido(body: Record<string, unknown>): boolean {
  const sonEnteros = CAMPOS_ENTEROS.every((campo) => Number.isInteger(body[campo]))
  const sonTexto = CAMPOS_TEXTO.every((campo) => typeof body[campo] === 'string')
  return sonEnteros && sonTexto
}

function buscarErrorDeDatos(partido: PartidoNuevo, equipos: Equipo[]): string | null {
  const existe = (id: string) => equipos.some((equipo) => equipo.id === id)
  if ((partido.golesLocal ?? 0) < 0 || (partido.golesVisitante ?? 0) < 0) return 'Los goles no pueden ser negativos'
  if (!existe(partido.local) || !existe(partido.visitante)) return 'El equipo no existe'
  if (partido.local === partido.visitante) return 'Un equipo no puede jugar contra sí mismo'
  return null
}

/** Valida el body de un partido: devuelve el error (400 o 422) o null si es válido. */
export function validarPartido(body: unknown, equipos: Equipo[]): ErrorValidacion | null {
  const datos = (body ?? {}) as Record<string, unknown>
  if (!tieneFormatoValido(datos)) {
    return { status: STATUS_FORMATO_INVALIDO, error: 'Faltan campos o tienen un tipo incorrecto' }
  }
  const error = buscarErrorDeDatos(datos as PartidoNuevo, equipos)
  return error ? { status: STATUS_DATOS_INVALIDOS, error } : null
}

/** Agrega un partido al fixture con id = máximo + 1 y lo devuelve. */
export function crearPartido(fixture: Partido[], nuevo: PartidoNuevo): Partido {
  const id = Math.max(0, ...fixture.map((partido) => partido.id)) + 1
  const { fecha, local, visitante, golesLocal, golesVisitante } = nuevo
  const partido = { id, fecha, local, visitante, golesLocal, golesVisitante }
  fixture.push(partido)
  return partido
}

/** Devuelve los partidos de un equipo ordenados por fecha, o null si el equipo no existe. */
export function buscarPartidosDeEquipo(fixture: Partido[], equipos: Equipo[], id: string): Partido[] | null {
  if (!equipos.some((equipo) => equipo.id === id)) return null
  return fixture
    .filter((partido) => partido.local === id || partido.visitante === id)
    .sort((a, b) => a.fecha - b.fecha)
}
