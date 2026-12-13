import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NosotrosPage from './NosotrosPage'

describe('NosotrosPage', () => {
  it('presenta el negocio, su misión y visión, y enlaza a Contacto y al blog', () => {
    render(
      <MemoryRouter>
        <NosotrosPage />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Nosotros' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Misión' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Visión' })).toBeInTheDocument()
    // Dentro del contenido (el menú y el pie también tienen enlaces a Contacto y Blog)
    const contenido = screen.getByRole('main')
    expect(within(contenido).getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '/contact')
    expect(within(contenido).getByRole('link', { name: 'blog' })).toHaveAttribute('href', '/blog')
  })
})