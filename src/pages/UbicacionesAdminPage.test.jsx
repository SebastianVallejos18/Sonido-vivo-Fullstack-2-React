import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import UbicacionesAdminPage from './UbicacionesAdminPage'
import {
  obtenerUbicaciones,
  crearUbicacion,
  actualizarUbicacion,
  desactivarUbicacion,
} from '../services/ubicacionesService'

vi.mock('../services/ubicacionesService', () => ({
  obtenerUbicaciones: vi.fn(),
  crearUbicacion: vi.fn(),
  actualizarUbicacion: vi.fn(),
  desactivarUbicacion: vi.fn(),
}))

// El mapa real se prueba en MapaTienda.test; aquí un botón simula el clic en el mapa
vi.mock('../components/organisms/MapaTienda', () => ({
  default: (props) => (
    <button type="button" onClick={() => props.onClickMapa(-33.0412345678, -71.4498765432)}>
      Clic en el mapa
    </button>
  ),
}))

const tienda = { id: 1, tipo: 'TIENDA', nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650', horario: 'Lun a Sáb', latitud: -33.0245, longitud: -71.555 }
const punto = { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', horario: null, latitud: -32.975, longitud: -71.54 }

function renderPage() {
  return render(
    <MemoryRouter>
      <UbicacionesAdminPage />
    </MemoryRouter>
  )
}

describe('UbicacionesAdminPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    obtenerUbicaciones.mockResolvedValue([tienda, punto])
  })

  it('carga las ubicaciones desde la API', async () => {
    renderPage()

    expect(screen.getByText('Cargando ubicaciones...')).toBeInTheDocument()
    expect(await screen.findByText('Av. Borgoño 14800')).toBeInTheDocument()
  })

  it('agrega un punto de retiro con la posición del clic en el mapa', async () => {
    crearUbicacion.mockResolvedValue({ id: 3 })
    renderPage()
    await screen.findByText('Av. Borgoño 14800')

    await userEvent.type(screen.getByLabelText('Nombre'), 'Punto Quilpué')
    await userEvent.type(screen.getByLabelText('Dirección'), 'Av. Los Carrera 800')
    await userEvent.click(screen.getByRole('button', { name: 'Clic en el mapa' }))
    await userEvent.click(screen.getByRole('button', { name: 'Agregar punto de retiro' }))

    expect(crearUbicacion).toHaveBeenCalledWith({
      nombre: 'Punto Quilpué', direccion: 'Av. Los Carrera 800', horario: '', latitud: -33.041235, longitud: -71.449877,
    })
    expect(await screen.findByText('Punto de retiro agregado al mapa.')).toBeInTheDocument()
  })

  it('el admin cambia la dirección de la tienda y mueve su marcador', async () => {
    actualizarUbicacion.mockResolvedValue(tienda)
    renderPage()
    await screen.findByText('Av. Borgoño 14800')

    await userEvent.click(screen.getByRole('button', { name: 'Editar Sonido Vivo - Tienda' }))
    const direccion = screen.getByLabelText('Dirección')
    await userEvent.clear(direccion)
    await userEvent.type(direccion, 'Av. Libertad 1000, Viña del Mar')
    await userEvent.click(screen.getByRole('button', { name: 'Clic en el mapa' }))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizarUbicacion).toHaveBeenCalledWith(1, {
      nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Libertad 1000, Viña del Mar', horario: 'Lun a Sáb',
      latitud: -33.041235, longitud: -71.449877,
    })
  })

  it('desactiva un punto de retiro', async () => {
    desactivarUbicacion.mockResolvedValue()
    renderPage()
    await screen.findByText('Av. Borgoño 14800')

    await userEvent.click(screen.getByRole('button', { name: 'Desactivar Punto Reñaca' }))

    expect(desactivarUbicacion).toHaveBeenCalledWith(2)
    expect(await screen.findByText('Punto de retiro desactivado: ya no aparece en el mapa.')).toBeInTheDocument()
  })

  it('muestra el error que responde la API', async () => {
    obtenerUbicaciones.mockRejectedValue({ response: { data: { error: 'Token requerido' } } })
    renderPage()

    expect(await screen.findByText('Token requerido')).toBeInTheDocument()
  })
})