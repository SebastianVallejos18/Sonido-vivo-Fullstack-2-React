import { api } from './api'
import { obtenerCategoriasAdmin, crearCategoria, actualizarCategoria, desactivarCategoria, activarCategoria } from './categoriasService'

vi.mock('./api', () => ({ api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn(), patch: vi.fn() } }))

describe('categoriasService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('el panel pide todas las categorías, también las inactivas', async () => {
    api.get.mockResolvedValue({ data: [{ id: 1, titulo: 'Bajos', slug: 'bajos', activo: true, productos: 3 }] })

    const lista = await obtenerCategoriasAdmin()

    expect(api.get).toHaveBeenCalledWith('/categorias', { params: { todas: true } })
    expect(lista[0].productos).toBe(3)
  })

  it('crea, renombra, desactiva y activa con el verbo HTTP de cada operación', async () => {
    api.post.mockResolvedValue({ data: {} })
    api.put.mockResolvedValue({ data: {} })
    api.delete.mockResolvedValue({ data: {} })
    api.patch.mockResolvedValue({ data: {} })

    await crearCategoria(' Ukeleles ')
    await actualizarCategoria(11, 'Ukeleles y Más')
    await desactivarCategoria(11)
    await activarCategoria(11)

    expect(api.post).toHaveBeenCalledWith('/categorias', { titulo: 'Ukeleles' })
    expect(api.put).toHaveBeenCalledWith('/categorias/11', { titulo: 'Ukeleles y Más' })
    expect(api.delete).toHaveBeenCalledWith('/categorias/11')
    expect(api.patch).toHaveBeenCalledWith('/categorias/11/activar')
  })
})