import { render, screen } from '@testing-library/react'
import App from './App'

function guardarSesion(rol) {
  const payload = { exp: Math.floor(Date.now() / 1000) + 3600 }
  const token = 'x.' + btoa(JSON.stringify(payload)) + '.firma'
  localStorage.setItem('sesion', JSON.stringify({ token, usuario: { id: 1, nombre: 'Prueba', rol } }))
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('sin sesión, el inicio redirige al login (solo login y registro son públicos)', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Inicio de sesión' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Productos destacados' })).not.toBeInTheDocument()
  })

  it('sin sesión, el catálogo también redirige al login', () => {
    window.history.pushState({}, '', '/catalogo')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Inicio de sesión' })).toBeInTheDocument()
  })

  it('sin sesión, el registro sigue siendo público', () => {
    window.history.pushState({}, '', '/register')
    render(<App />)

    expect(window.location.pathname).toBe('/register')
  })

  it('con sesión, arranca en el inicio', () => {
    guardarSesion('CLIENTE')
    render(<App />)

    expect(screen.getByRole('heading', { level: 2, name: 'Productos destacados' })).toBeInTheDocument()
  })
})