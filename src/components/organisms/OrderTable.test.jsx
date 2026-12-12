import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import OrderTable from './OrderTable'

const pedidos = [
  { id: 1, fecha: '2026-11-27T12:00:00Z', cliente: 'Ana', metodo: 'despacho', total: 129990, codigoEstado: 'EN_PREPARACION', estado: 'En preparación', codigoPago: 'APROBADO', pago: 'Pagado' },
  { id: 2, fecha: '2026-11-27T12:00:00Z', cliente: 'Beto', metodo: 'retiro', total: 8990, codigoEstado: 'ENTREGADO', estado: 'Entregado', codigoPago: 'APROBADO', pago: 'Pagado' },
  { id: 3, fecha: '2026-11-27T12:00:00Z', cliente: 'Carla', metodo: 'despacho', total: 5000, codigoEstado: 'EN_PREPARACION', estado: 'En preparación', codigoPago: 'PENDIENTE', pago: 'Pendiente de pago' },
  { id: 4, fecha: '2026-11-27T12:00:00Z', cliente: 'Dani', metodo: 'despacho', total: 5000, codigoEstado: 'ANULADO', estado: 'Anulado', codigoPago: 'RECHAZADO', pago: 'Pago rechazado' },
]

function renderTabla(props) {
  return render(
    <MemoryRouter>
      <OrderTable pedidos={pedidos} {...props} />
    </MemoryRouter>
  )
}

describe('OrderTable', () => {
  it('avisa cuando no hay pedidos', () => {
    render(<MemoryRouter><OrderTable pedidos={[]} /></MemoryRouter>)
    expect(screen.getByText('No hay pedidos para mostrar.')).toBeInTheDocument()
  })

  it('muestra cada pedido con su total, entrega y estado', () => {
    renderTabla()
    expect(screen.getByText('#1')).toBeInTheDocument()
    expect(screen.getByText('$129.990')).toBeInTheDocument()
    expect(screen.getByText('Retiro en tienda')).toBeInTheDocument()
    expect(screen.getAllByText('En preparación')).toHaveLength(2)
    expect(screen.getByText('Pendiente de pago')).toBeInTheDocument()
    expect(screen.getByText('Anulado')).toBeInTheDocument()
    expect(screen.getByText('Pago rechazado')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver detalle del pedido 1' })).toHaveAttribute('href', '/pedidos/1')
  })

  it('sin mostrarCliente no muestra la columna Cliente ni botones de estado', () => {
    renderTabla()
    expect(screen.queryByRole('columnheader', { name: 'Cliente' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('el vendedor no puede despachar un pedido sin pago aprobado', () => {
    renderTabla({ mostrarCliente: true, onAvanzar: vi.fn() })
    expect(screen.queryByRole('button', { name: 'Marcar pedido 3 como Despachado' })).not.toBeInTheDocument()
  })



  it('en modo vendedor muestra el cliente y el botón para avanzar solo si hay siguiente estado', async () => {
    const user = userEvent.setup()
    const fakeAvanzar = vi.fn()
    renderTabla({ mostrarCliente: true, onAvanzar: fakeAvanzar })

    expect(screen.getByRole('columnheader', { name: 'Cliente' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(1) // el entregado no tiene botón

    await user.click(screen.getByRole('button', { name: 'Marcar pedido 1 como Despachado' }))
    // Sin código de seguimiento escrito, se envía vacío (es opcional)
    expect(fakeAvanzar).toHaveBeenCalledWith(pedidos[0], 'DESPACHADO', '')
  })

  it('pide el código de seguimiento solo al despachar un pedido con despacho', () => {
    renderTabla({
      mostrarCliente: true,
      onAvanzar: vi.fn(),
      pedidos: [
        { ...pedidos[0], id: 7, metodo: 'retiro' },
        { ...pedidos[0], id: 8, codigoEstado: 'DESPACHADO', estado: 'Despachado' },
      ],
    })
    expect(screen.queryByLabelText(/Código de seguimiento/)).not.toBeInTheDocument()
  })
})