import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UbicacionTable from './UbicacionTable'

const tienda = { id: 1, tipo: 'TIENDA', nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650' }
const punto = { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800' }

describe('UbicacionTable', () => {
  it('la tienda solo se edita; los puntos de retiro también se desactivan', async () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    render(<UbicacionTable ubicaciones={[tienda, punto]} onEdit={onEdit} onDelete={onDelete} />)

    expect(screen.queryByRole('button', { name: 'Desactivar Sonido Vivo - Tienda' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Editar Sonido Vivo - Tienda' }))
    expect(onEdit).toHaveBeenCalledWith(tienda)

    await userEvent.click(screen.getByRole('button', { name: 'Desactivar Punto Reñaca' }))
    expect(onDelete).toHaveBeenCalledWith(punto)
  })
})