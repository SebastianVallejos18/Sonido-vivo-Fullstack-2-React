import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import BlogPage from './BlogPage'
import BlogPostPage from './BlogPostPage'

function renderApp(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('Blog', () => {
  it('lista las entradas con su resumen y un enlace a cada detalle', () => {
    renderApp('/blog')

    expect(screen.getByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument()
    expect(screen.getAllByRole('article').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('link', { name: 'Leer más: Cómo elegir tu primera guitarra' }))
      .toHaveAttribute('href', '/blog/como-elegir-tu-primera-guitarra')
  })

  it('al leer una entrada muestra su detalle completo y permite volver', async () => {
    const user = userEvent.setup()
    renderApp('/blog')

    await user.click(screen.getByRole('link', { name: 'Leer más: Cómo elegir tu primera guitarra' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Cómo elegir tu primera guitarra' })).toBeInTheDocument()
    expect(screen.getByText(/La primera guitarra define/)).toBeInTheDocument()
    expect(screen.getByText('20 de noviembre de 2026')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Volver al blog' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument()
  })

  it('una entrada que no existe muestra un aviso', () => {
    renderApp('/blog/no-existe')
    expect(screen.getByRole('alert')).toHaveTextContent('No encontramos esa entrada del blog.')
  })
})