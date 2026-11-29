import { api } from './api'
import {
  obtenerUbicaciones,
  crearUbicacion,
  actualizarUbicacion,
  desactivarUbicacion,
} from './ubicacionesService'

vi.mock('./api', () => ({ api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const formulario = { nombre: ' Punto Quilpué ', direccion: ' Av. Los Carrera 800 ', horario: '', latitud: -33.04, longitud: -71.44 }
const enviado = { nombre: 'Punto Quilpué', direccion: 'Av. Los Carrera 800', horario: '', latitud: -33.04, longitud: -71.44 }

describe('ubicacionesService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('obtenerUbicaciones pide GET /ubicaciones', async () => {
    api.get.mockResolvedValue({ data: [{ id: 1 }] })
    expect(await obtenerUbicaciones()).toEqual([{ id: 1 }])
    expect(api.get).toHaveBeenCalledWith('/ubicaciones')
  })

  it('crearUbicacion envía un punto de retiro con los textos limpios', async () => {
    api.post.mockResolvedValue({ data: { id: 4 } })
    await crearUbicacion(formulario)
    expect(api.post).toHaveBeenCalledWith('/ubicaciones', { ...enviado, tipo: 'RETIRO' })
  })

  it('actualizarUbicacion hace PUT sin cambiar el tipo', async () => {
    api.put.mockResolvedValue({ data: { id: 1 } })
    await actualizarUbicacion(1, formulario)
    expect(api.put).toHaveBeenCalledWith('/ubicaciones/1', enviado)
  })

  it('desactivarUbicacion hace DELETE', async () => {
    api.delete.mockResolvedValue({})
    await desactivarUbicacion(3)
    expect(api.delete).toHaveBeenCalledWith('/ubicaciones/3')
  })
})