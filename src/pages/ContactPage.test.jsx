import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ContactPage from './ContactPage'
import { obtenerUbicaciones } from '../services/ubicacionesService'

vi.mock('../services/ubicacionesService', () => ({ obtenerUbicaciones: vi.fn() }))

const ubicaciones = [
  { id: 1, tipo: 'TIENDA', nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650', horario: 'Lun a Sáb', latitud: -33.0245, longitud: -71.555 },
  { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', horario: null, latitud: -32.975, longitud: -71.54 },
]

function renderPage() {
  return render(
    <MemoryRouter>
      <ContactPage />
    </MemoryRouter>
  )
}

describe('ContactPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    obtenerUbicaciones.mockResolvedValue(ubicaciones)
  })

  it('muestra el título del formulario de contacto', () => {
    renderPage()

    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument()
  })

  it('carga el mapa con la tienda y los puntos de retiro desde la API', async () => {
    const { container } = renderPage()

    expect(screen.getByText('Cargando mapa...')).toBeInTheDocument()
    expect(await screen.findByText('Av. Borgoño 14800')).toBeInTheDocument()
    expect(container.querySelector('.leaflet-container')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cómo llegar a Sonido Vivo - Tienda' })).toBeInTheDocument()
  })

  it('si la API falla, avisa y deja usar el formulario', async () => {
    obtenerUbicaciones.mockRejectedValue({ response: { data: { error: 'Token requerido' } } })
    renderPage()

    expect(await screen.findByText('Token requerido')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument()
  })
})