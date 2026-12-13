import { api } from './api'
import { obtenerPerfil, actualizarPerfil, obtenerSesion } from './authService'

vi.mock('./api', () => ({ api: { get: vi.fn(), put: vi.fn(), post: vi.fn() } }))

const perfilApi = { id: 3, nombre: 'Ana Pérez', email: 'ana@correo.cl', rol: 'CLIENTE', telefono: null, direccion: null }

function guardarSesion() {
  const payload = { exp: Math.floor(Date.now() / 1000) + 3600 }
  const token = 'x.' + btoa(JSON.stringify(payload)) + '.firma'
  localStorage.setItem('sesion', JSON.stringify({ token, usuario: { id: 3, nombre: 'Ana', email: 'ana@correo.cl', rol: 'CLIENTE' } }))
}

describe('authService - perfil', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('obtenerPerfil pide GET /auth/perfil y usa "correo" en vez de "email"', async () => {
    api.get.mockResolvedValue({ data: perfilApi })

    const perfil = await obtenerPerfil()

    expect(api.get).toHaveBeenCalledWith('/auth/perfil')
    expect(perfil).toEqual({ nombre: 'Ana Pérez', correo: 'ana@correo.cl', rol: 'CLIENTE', telefono: '', direccion: '' })
  })

  it('actualizarPerfil hace PUT /auth/perfil y actualiza el nombre de la sesión', async () => {
    guardarSesion()
    api.put.mockResolvedValue({ data: { ...perfilApi, nombre: 'Ana María', telefono: '+56912345678' } })

    await actualizarPerfil({
      nombre: ' Ana María ', correo: 'ANA@correo.cl', telefono: '+56 9 1234 5678', direccion: '',
      passwordActual: '', passwordNueva: '', passwordConfirmar: '',
    })

    expect(api.put).toHaveBeenCalledWith('/auth/perfil', {
      nombre: 'Ana María', email: 'ana@correo.cl', telefono: '+56912345678', direccion: '',
    })
    expect(obtenerSesion().usuario.nombre).toBe('Ana María')
  })

  it('solo envía las contraseñas si se quiere cambiar la contraseña', async () => {
    guardarSesion()
    api.put.mockResolvedValue({ data: perfilApi })

    await actualizarPerfil({
      nombre: 'Ana', correo: 'ana@correo.cl', telefono: '', direccion: '',
      passwordActual: 'ClaveVieja1', passwordNueva: 'ClaveNueva1', passwordConfirmar: 'ClaveNueva1',
    })

    expect(api.put.mock.calls[0][1]).toMatchObject({ password_actual: 'ClaveVieja1', password_nueva: 'ClaveNueva1' })
  })
})