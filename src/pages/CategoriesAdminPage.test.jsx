import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import CategoriesAdminPage from './CategoriesAdminPage'
import {
  obtenerCategoriasAdmin,
  crearCategoria,
  actualizarCategoria,
  desactivarCategoria,
  activarCategoria,
} from '../services/categoriasService'

vi.mock('../services/categoriasService', () => ({
  obtenerCategoriasAdmin: vi.fn(),
  crearCategoria: vi.fn(),
  actualizarCategoria: vi.fn(),
  desactivarCategoria: vi.fn(),
  activarCategoria: vi.fn(),
}))

const categorias = [
  { id: 1, titulo: 'Bajos Eléctricos', slug: 'bajos-electricos', activo: true, productos: 3 },
  { id: 11, titulo: 'Ukeleles', slug: 'ukeleles', activo: false, productos: 0 },
]

function guardarSesion(rol) {
  const payload = { exp: Math.floor(Date.now() / 1000) + 3600 }
  const token = 'x.' + btoa(JSON.stringify(payload)) + '.firma'
  localStorage.setItem('sesion', JSON.stringify({ token, usuario: { id: 1, nombre: 'Persona', rol } }))
}

function renderPage() {
  return render(
    <MemoryRouter>
      <CategoriesAdminPage />
    </MemoryRouter>
  )
}

describe('CategoriesAdminPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    obtenerCategoriasAdmin.mockResolvedValue(categorias)
  })

  it('lista las categorías con sus productos y su estado', async () => {
    guardarSesion('ADMIN')
    renderPage()

    expect(await screen.findByText('Bajos Eléctricos')).toBeInTheDocument()
    expect(screen.getByText('/bajos-electricos')).toBeInTheDocument()
    expect(screen.getByText('Inactiva')).toBeInTheDocument()
  })

  it('crea una categoría y recarga la lista', async () => {
    const user = userEvent.setup()
    guardarSesion('VENDEDOR')
    crearCategoria.mockResolvedValue({})
    renderPage()

    await user.type(await screen.findByLabelText('Nombre de la categoría'), 'Arpas')
    await user.click(screen.getByRole('button', { name: 'Crear categoría' }))

    expect(crearCategoria).toHaveBeenCalledWith('Arpas')
    expect(await screen.findByRole('status')).toHaveTextContent('Categoría creada.')
    expect(obtenerCategoriasAdmin).toHaveBeenCalledTimes(2)
  })

  it('no envía un nombre demasiado corto', async () => {
    const user = userEvent.setup()
    guardarSesion('ADMIN')
    renderPage()

    await user.type(await screen.findByLabelText('Nombre de la categoría'), 'ab')
    await user.click(screen.getByRole('button', { name: 'Crear categoría' }))

    expect(screen.getByText('El nombre debe tener al menos 3 caracteres.')).toBeInTheDocument()
    expect(crearCategoria).not.toHaveBeenCalled()
  })

  it('renombra una categoría existente', async () => {
    const user = userEvent.setup()
    guardarSesion('ADMIN')
    actualizarCategoria.mockResolvedValue({})
    renderPage()

    await user.click(await screen.findByRole('button', { name: 'Renombrar Bajos Eléctricos' }))
    const campo = screen.getByLabelText('Nombre de la categoría')
    expect(campo).toHaveValue('Bajos Eléctricos')
    await user.clear(campo)
    await user.type(campo, 'Bajos')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizarCategoria).toHaveBeenCalledWith(1, 'Bajos')
  })

  it('el ADMIN ve el error de la regla de negocio al desactivar una categoría con productos', async () => {
    const user = userEvent.setup()
    guardarSesion('ADMIN')
    desactivarCategoria.mockRejectedValue({
      response: { status: 409, data: { error: 'La categoría tiene 3 producto(s) activo(s): muévelos o desactívalos primero' } },
    })
    renderPage()

    await user.click(await screen.findByRole('button', { name: 'Desactivar Bajos Eléctricos' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('3 producto(s) activo(s)')
  })

  it('el ADMIN reactiva una categoría inactiva', async () => {
    const user = userEvent.setup()
    guardarSesion('ADMIN')
    activarCategoria.mockResolvedValue({})
    renderPage()

    await user.click(await screen.findByRole('button', { name: 'Activar Ukeleles' }))

    expect(activarCategoria).toHaveBeenCalledWith(11)
  })

  it('el VENDEDOR no ve los botones de desactivar ni activar', async () => {
    guardarSesion('VENDEDOR')
    renderPage()

    await screen.findByText('Bajos Eléctricos')
    expect(screen.queryByRole('button', { name: /^Desactivar/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Activar/ })).not.toBeInTheDocument()
  })
})