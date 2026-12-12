import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import PagoResultadoPage from './PagoResultadoPage'
import { confirmarPago } from '../services/pedidosService'

// El backend es quien consulta a Mercado Pago: aquí se reemplaza por una función falsa
vi.mock('../services/pedidosService', () => ({ confirmarPago: vi.fn() }))

function renderPage(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <PagoResultadoPage />
    </MemoryRouter>
  )
}

describe('PagoResultadoPage (vuelta desde Mercado Pago)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('con pago aprobado: confirma con el backend y muestra el pedido pagado', async () => {
    confirmarPago.mockResolvedValue({ id: 12, codigoPago: 'APROBADO', total: 129990 })
    renderPage('/pago/resultado?payment_id=123456&status=approved')

    expect(await screen.findByRole('heading', { name: '¡Pago aprobado!' })).toBeInTheDocument()
    expect(confirmarPago).toHaveBeenCalledWith('123456')
    expect(screen.getByText('Pedido #12 · $129.990')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver comprobante' })).toHaveAttribute('href', '/pedidos/12/comprobante')
  })

  it('con pago rechazado: avisa que el pedido se anuló y el stock volvió', async () => {
    confirmarPago.mockResolvedValue({ id: 13, codigoPago: 'RECHAZADO', total: 5000 })
    renderPage('/pago/resultado?payment_id=999&status=rejected')

    expect(await screen.findByRole('heading', { name: 'Pago rechazado' })).toBeInTheDocument()
    expect(screen.getByText(/se anuló/)).toBeInTheDocument()
  })

  it('con pago pendiente: indica que aún no se confirma', async () => {
    confirmarPago.mockResolvedValue({ id: 14, codigoPago: 'PENDIENTE', total: 5000 })
    renderPage('/pago/resultado?payment_id=555&status=in_process')

    expect(await screen.findByRole('heading', { name: 'Pago pendiente' })).toBeInTheDocument()
  })

  it('sin payment_id (el cliente volvió sin pagar) no llama al backend', () => {
    renderPage('/pago/resultado?status=null')

    expect(screen.getByRole('alert')).toHaveTextContent('No se completó el pago')
    expect(confirmarPago).not.toHaveBeenCalled()
  })

  it('si el backend rechaza la confirmación muestra su mensaje', async () => {
    confirmarPago.mockRejectedValue({ response: { status: 409, data: { error: 'El monto pagado no coincide con el total del pedido' } } })
    renderPage('/pago/resultado?payment_id=1')

    expect(await screen.findByRole('alert')).toHaveTextContent('El monto pagado no coincide')
  })
})