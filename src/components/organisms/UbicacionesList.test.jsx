import { render, screen } from '@testing-library/react'
import UbicacionesList from './UbicacionesList'

const ubicaciones = [
  { id: 1, tipo: 'TIENDA', nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650', horario: 'Lun a Sáb 10:00 - 19:00', latitud: -33.0245, longitud: -71.555 },
  { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', horario: null, latitud: -32.975, longitud: -71.54 },
]

describe('UbicacionesList', () => {
  it('muestra la dirección exacta, el tipo y el horario de cada ubicación', () => {
    render(<UbicacionesList ubicaciones={ubicaciones} />)

    expect(screen.getByText('Av. Valparaíso 650')).toBeInTheDocument()
    expect(screen.getByText('Tienda física')).toBeInTheDocument()
    expect(screen.getByText('Punto de retiro')).toBeInTheDocument()
    expect(screen.getByText('Lun a Sáb 10:00 - 19:00')).toBeInTheDocument()
  })

  it('cada ubicación tiene su link Cómo llegar que abre en otra pestaña', () => {
    render(<UbicacionesList ubicaciones={ubicaciones} />)

    const link = screen.getByRole('link', { name: 'Cómo llegar a Punto Reñaca' })
    expect(link).toHaveAttribute('href', 'https://www.google.com/maps/dir/?api=1&destination=-32.975,-71.54')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('avisa cuando no hay ubicaciones', () => {
    render(<UbicacionesList ubicaciones={[]} />)
    expect(screen.getByText('No hay ubicaciones registradas.')).toBeInTheDocument()
  })
})