import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ProfilePage from './ProfilePage'
import { obtenerPerfil, actualizarPerfil } from '../services/authService'

vi.mock('../services/authService', async (original) => ({
  ...(await original()),
  obtenerPerfil: vi.fn(),
  actualizarPerfil: vi.fn(),
}))

const perfil = { nombre: 'Ana Pérez', correo: 'ana@correo.cl', rol: 'CLIENTE', telefono: '', direccion: '' }

function renderPage() {
  return render(
    <MemoryRouter>
      <ProfilePage />
    </MemoryRouter>
  )
}

describe('ProfilePage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    obtenerPerfil.mockResolvedValue(perfil)
  })

  it('muestra los datos de la cuenta y el rol, que no se puede editar', async () => {
    renderPage()

    expect(await screen.findByLabelText('Nombre')).toHaveValue('Ana Pérez')
    expect(screen.getByLabelText('Correo electrónico')).toHaveValue('ana@correo.cl')
    expect(screen.getByText('Cliente')).toBeInTheDocument()
    expect(screen.queryByLabelText('Rol')).not.toBeInTheDocument()
  })

  it('guarda el teléfono y la dirección y avisa', async () => {
    const user = userEvent.setup()
    actualizarPerfil.mockResolvedValue({ ...perfil, telefono: '+56912345678', direccion: 'Av. Libertad 123' })
    renderPage()

    await user.type(await screen.findByLabelText('Teléfono (opcional)'), '+56912345678')
    await user.type(screen.getByLabelText('Dirección de despacho (opcional)'), 'Av. Libertad 123')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizarPerfil).toHaveBeenCalledWith(expect.objectContaining({ telefono: '+56912345678', direccion: 'Av. Libertad 123' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Datos actualizados.')
    expect(screen.getByLabelText('Teléfono (opcional)')).toHaveValue('+56912345678')
  })

  it('no envía si las contraseñas nuevas no coinciden', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(await screen.findByLabelText('Contraseña actual'), 'ClaveVieja1')
    await user.type(screen.getByLabelText('Nueva contraseña'), 'ClaveNueva1')
    await user.type(screen.getByLabelText('Repite la nueva contraseña'), 'OtraClave1')
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(screen.getByText('Las contraseñas no coinciden.')).toBeInTheDocument()
    expect(actualizarPerfil).not.toHaveBeenCalled()
  })

  it('muestra el error de la API (por ejemplo, correo ya registrado)', async () => {
    const user = userEvent.setup()
    actualizarPerfil.mockRejectedValue({ response: { status: 409, data: { error: 'El email ya está registrado' } } })
    renderPage()

    await user.click(await screen.findByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('El email ya está registrado')
  })
})