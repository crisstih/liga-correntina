import type { Partido } from './types'

export type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

/** Dice quién ganó un partido, si fue empate o si todavía no se jugó. */
export function resultadoDe(partido: Partido): Resultado {
  const { golesLocal, golesVisitante } = partido
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}
