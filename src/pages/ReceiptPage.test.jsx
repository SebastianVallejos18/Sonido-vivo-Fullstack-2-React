import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ReceiptPage from './ReceiptPage'
import { obtenerPedido } from '../services/pedidosService'

vi.mock('../services/pedidosService', () => ({ obtenerPedido: vi.fn() }))

const pedido = {
  id: 18, fecha: '2026-12-12T07:25:39Z', cliente: 'pablo', correo: 'pablo@gmail.com', telefono: '+56912345678',
  metodo: 'despacho', direccion: 'Antonio Varas 717', estado: 'Despachado', pago: 'Pagado', codigoSeguimiento: 'CX-12345678',
  total: 119000,
  items: [
    { producto_id: 36, nombre: 'Pedal Overdrive', cantidad: 2, precio_unitario: 50000 },
    { producto_id: 41, nombre: 'Capotraste Guitarra', cantidad: 1, precio_unitario: 19000 },
  ],
}

function renderPage(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/pedidos/:id/comprobante" element={<ReceiptPage />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('ReceiptPage (comprobante de compra)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra el número, el cliente, los productos con subtotal y el total con IVA', async () => {
    obtenerPedido.mockResolvedValue(pedido)
    renderPage('/pedidos/18/comprobante')

    expect(await screen.findByRole('heading', { name: 'Comprobante de compra' })).toBeInTheDocument()
    expect(obtenerPedido).toHaveBeenCalledWith('18')
    expect(screen.getByText('N° 000018')).toBeInTheDocument()
    expect(screen.getByText('Despacho a: Antonio Varas 717')).toBeInTheDocument()
    expect(screen.getByText('Seguimiento: CX-12345678')).toBeInTheDocument()

    const fila = screen.getByText('Pedal Overdrive').closest('tr')
    expect(within(fila).getByText('$100.000')).toBeInTheDocument()
    expect(screen.getByText('$119.000')).toBeInTheDocument()
    expect(screen.getByText('$100.000', { selector: 'tfoot td' })).toBeInTheDocument()
    expect(screen.getByText('$19.000', { selector: 'tfoot td' })).toBeInTheDocument()
  })

  it('el botón imprime y hay un enlace de vuelta al pedido', async () => {
    const user = userEvent.setup()
    const imprimir = vi.spyOn(window, 'print').mockImplementation(() => {})
    obtenerPedido.mockResolvedValue(pedido)
    renderPage('/pedidos/18/comprobante')

    await user.click(await screen.findByRole('button', { name: 'Imprimir o guardar en PDF' }))

    expect(imprimir).toHaveBeenCalled()
    expect(screen.getByRole('link', { name: 'Volver al pedido' })).toHaveAttribute('href', '/pedidos/18')
    imprimir.mockRestore()
  })

  it('si el pedido es de otro cliente, muestra el error del backend', async () => {
    obtenerPedido.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage('/pedidos/18/comprobante')

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })
})