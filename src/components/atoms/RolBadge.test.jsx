import { render, screen } from '@testing-library/react'
import RolBadge from './RolBadge'

describe('RolBadge', () => {
  it('cada rol tiene su texto y su color', () => {
    render(
      <>
        <RolBadge rol="ADMIN" />
        <RolBadge rol="VENDEDOR" />
        <RolBadge rol="CLIENTE" />
      </>
    )
    expect(screen.getByText('Admin')).toHaveStyle({ backgroundColor: '#a15dc9' })
    expect(screen.getByText('Vendedor')).toHaveStyle({ backgroundColor: '#f04c0b' })
    expect(screen.getByText('Cliente')).toHaveStyle({ backgroundColor: '#00aab9' })
  })

  it('acepta el rol como texto de la lista de usuarios', () => {
    render(<RolBadge rol="Administrador" />)
    expect(screen.getByText('Admin')).toBeInTheDocument()
  })

  it('no muestra nada si el rol no existe', () => {
    const { container } = render(<RolBadge rol="OTRO" />)
    expect(container).toBeEmptyDOMElement()
  })
})