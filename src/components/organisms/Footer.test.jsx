import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer'

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  )
}

describe('Footer', () => {
  it('muestra el texto de derechos y ubicación', () => {
    renderFooter()
    expect(screen.getByText('© 2026 Sonido Vivo - Viña del Mar, Chile')).toBeInTheDocument()
  })

  it('se renderiza como pie de página', () => {
    renderFooter()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('tiene enlaces a Nosotros, Blog y Contacto', () => {
    renderFooter()
    expect(screen.getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '/nosotros')
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog')
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '/contact')
  })
})