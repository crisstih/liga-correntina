import { resultadoDe } from '../partidos'
import type { Equipo, Partido } from '../types'

const TEXTO_EMPATE = 'Empate'
const TEXTO_PENDIENTE = 'Por jugar'

function nombreDe(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

/** Muestra un partido en una tarjeta y destaca al ganador. */
export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const local = nombreDe(equipos, partido.local)
  const visitante = nombreDe(equipos, partido.visitante)
  const resultado = resultadoDe(partido)
  const ganador = resultado === 'local' ? local : resultado === 'visitante' ? visitante : null
  const marca = (nombre: string) => (nombre === ganador ? <strong>{nombre}</strong> : nombre)
  const estado = ganador ? `Ganó ${ganador}` : resultado === 'empate' ? TEXTO_EMPATE : TEXTO_PENDIENTE

  return (
    <article aria-label={`${local} vs ${visitante}`} className="tarjeta-partido">
      <p>Fecha {partido.fecha}</p>
      <p>
        {marca(local)} vs {marca(visitante)}
      </p>
      {resultado !== 'pendiente' && <p>{`${partido.golesLocal} - ${partido.golesVisitante}`}</p>}
      <p>{estado}</p>
    </article>
  )
}
