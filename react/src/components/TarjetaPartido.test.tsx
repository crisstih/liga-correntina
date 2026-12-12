import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const equipos: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
  { id: 'boca', nombre: 'Boca Juniors' },
]

const ganadoPorLocal: Partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }
const empatado: Partido = { id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 }
const pendiente: Partido = { id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null }

describe('TarjetaPartido', () => {
  it('CA-1: muestra los nombres de los equipos y el marcador', () => {
    render(<TarjetaPartido partido={ganadoPorLocal} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
    expect(tarjeta).toHaveTextContent('Camba Cuá FC')
    expect(tarjeta).toHaveTextContent('River Plate')
    expect(tarjeta).toHaveTextContent('2 - 1')
  })

  it('CA-2: indica con texto quién ganó', () => {
    render(<TarjetaPartido partido={ganadoPorLocal} equipos={equipos} />)

    expect(screen.getByText('Ganó Camba Cuá FC')).toBeInTheDocument()
  })

  it('CA-3: muestra Empate cuando los goles son iguales', () => {
    render(<TarjetaPartido partido={empatado} equipos={equipos} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
  })

  it('CA-4: muestra Por jugar y ningún marcador si el partido no se jugó', () => {
    render(<TarjetaPartido partido={pendiente} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })
    expect(tarjeta).toHaveTextContent('Por jugar')
    expect(tarjeta).not.toHaveTextContent(/\d+ - \d+/)
  })
})
