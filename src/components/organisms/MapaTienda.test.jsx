import { render, screen, fireEvent } from '@testing-library/react'
import MapaTienda from './MapaTienda'

const ubicaciones = [
  { id: 1, tipo: 'TIENDA', nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650', horario: 'Lun a Sáb', latitud: -33.0245, longitud: -71.555 },
  { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', horario: '', latitud: -32.975, longitud: -71.54 },
]

describe('MapaTienda', () => {
  it('dibuja el mapa con un marcador para la tienda y un círculo por punto de retiro', () => {
    const { container } = render(<MapaTienda ubicaciones={ubicaciones} />)

    expect(container.querySelector('.leaflet-container')).toBeInTheDocument()
    expect(container.querySelectorAll('.leaflet-marker-icon')).toHaveLength(1)
    expect(container.querySelectorAll('path.leaflet-interactive')).toHaveLength(1)
  })

  it('al hacer clic en la tienda muestra su dirección y el link Cómo llegar', () => {
    const { container } = render(<MapaTienda ubicaciones={ubicaciones} />)

    fireEvent.click(container.querySelector('.leaflet-marker-icon'))

    expect(screen.getByText('Av. Valparaíso 650')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cómo llegar' }))
      .toHaveAttribute('href', 'https://www.google.com/maps/dir/?api=1&destination=-33.0245,-71.555')
  })

  it('muestra el marcador que se está editando', () => {
    const { container } = render(
      <MapaTienda ubicaciones={ubicaciones} seleccion={{ latitud: -33.05, longitud: -71.6 }} />
    )

    expect(container.querySelectorAll('path.leaflet-interactive')).toHaveLength(2)
  })
})