import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import OrderDetailPage from './OrderDetailPage'
import { obtenerPedido, crearPago, irAlPago, verificarPago } from '../services/pedidosService'

vi.mock('../services/pedidosService', () => ({ obtenerPedido: vi.fn(), crearPago: vi.fn(), irAlPago: vi.fn(), verificarPago: vi.fn() }))

function renderPage(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/pedidos/:id" element={<OrderDetailPage />} />
      </Routes>
    </MemoryRouter>
  )
}

function guardarSesion(rol) {
  const payload = { exp: Math.floor(Date.now() / 1000) + 3600 }
  const token = 'x.' + btoa(JSON.stringify(payload)) + '.firma'
  localStorage.setItem('sesion', JSON.stringify({ token, usuario: { id: 3, nombre: 'Ana', email: 'ana@correo.cl', rol } }))
}

  const pendiente = {
  id: 9, cliente: 'Ana', correo: 'ana@correo.cl', telefono: '+56912345678', metodo: 'despacho',
  direccion: 'Av. Libertad 123', estado: 'En preparación', codigoPago: 'PENDIENTE', pago: 'Pendiente de pago', total: 5000,
  items: [{ producto_id: 5, nombre: 'Púas', cantidad: 1, precio_unitario: 5000 }],
}

  describe('OrderDetailPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('pide el pedido de la URL y muestra sus productos y total', async () => {
    obtenerPedido.mockResolvedValue({
      id: 7, cliente: 'Ana', correo: 'ana@correo.cl', telefono: '+56912345678', metodo: 'despacho',
      direccion: 'Av. Libertad 123', estado: 'En preparación', total: 259980,
      items: [{ producto_id: 5, nombre: 'Guitarra Folk', cantidad: 2, precio_unitario: 129990 }],
    })
    renderPage('/pedidos/7')

    expect(await screen.findByRole('heading', { name: 'Pedido #7' })).toBeInTheDocument()
    expect(obtenerPedido).toHaveBeenCalledWith('7')
    expect(screen.getByText('2 x Guitarra Folk')).toBeInTheDocument()
    expect(screen.getByText('Despacho a: Av. Libertad 123')).toBeInTheDocument()
    expect(screen.getByText('Total: $259.980')).toBeInTheDocument()
  })

  it('pide el pedido de la URL y muestra sus productos y total', async () => {
    obtenerPedido.mockResolvedValue({
      id: 7, cliente: 'Ana', correo: 'ana@correo.cl', telefono: '+56912345678', metodo: 'despacho',
      direccion: 'Av. Libertad 123', estado: 'En preparación', total: 259980,
      items: [{ producto_id: 5, nombre: 'Guitarra Folk', cantidad: 2, precio_unitario: 129990 }],
    })
    renderPage('/pedidos/7')

    expect(await screen.findByRole('heading', { name: 'Pedido #7' })).toBeInTheDocument()
    expect(obtenerPedido).toHaveBeenCalledWith('7')
    expect(screen.getByText('2 x Guitarra Folk')).toBeInTheDocument()
    expect(screen.getByText('Despacho a: Av. Libertad 123')).toBeInTheDocument()
    expect(screen.getByText('Total: $259.980')).toBeInTheDocument()
  })

  it('si es retiro muestra dónde retirar, el link Cómo llegar y el mapa', async () => {
    obtenerPedido.mockResolvedValue({
      id: 8, cliente: 'Ana', correo: 'ana@correo.cl', telefono: '+56912345678', metodo: 'retiro',
      direccion: '', estado: 'En preparación', total: 129990,
      items: [{ producto_id: 5, nombre: 'Guitarra Folk', cantidad: 1, precio_unitario: 129990 }],
      retiro: { id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', latitud: -32.975, longitud: -71.54 },
    })
    const { container } = renderPage('/pedidos/8')

    expect(await screen.findByText('Punto Reñaca')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cómo llegar' }))
      .toHaveAttribute('href', 'https://www.google.com/maps/dir/?api=1&destination=-32.975,-71.54')
    expect(container.querySelector('.leaflet-container')).toBeInTheDocument()
  })


  it('el cliente puede pagar después un pedido que quedó pendiente', async () => {
    const user = userEvent.setup()
    guardarSesion('CLIENTE')
    obtenerPedido.mockResolvedValue(pendiente)
    crearPago.mockResolvedValue('https://www.mercadopago.cl/checkout?pref_id=p9')
    renderPage('/pedidos/9')

    expect(await screen.findByText('Pago: Pendiente de pago')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Pagar con Mercado Pago' }))

    expect(crearPago).toHaveBeenCalledWith(9)
    expect(irAlPago).toHaveBeenCalledWith('https://www.mercadopago.cl/checkout?pref_id=p9')
  })

  it('un pedido pagado o visto por el vendedor no muestra el botón de pago', async () => {
    guardarSesion('VENDEDOR')
    obtenerPedido.mockResolvedValue(pendiente)
    renderPage('/pedidos/9')

    expect(await screen.findByText('Pago: Pendiente de pago')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Pagar con Mercado Pago' })).not.toBeInTheDocument()
  })


  it('"Ya pagué: verificar pago" actualiza el pedido con lo que registra Mercado Pago', async () => {
    const user = userEvent.setup()
    guardarSesion('CLIENTE')
    obtenerPedido.mockResolvedValue(pendiente)
    verificarPago.mockResolvedValue({ ...pendiente, codigoPago: 'APROBADO', pago: 'Pagado' })
    renderPage('/pedidos/9')

    await user.click(await screen.findByRole('button', { name: 'Ya pagué: verificar pago' }))

    expect(verificarPago).toHaveBeenCalledWith(9)
    expect(await screen.findByText('Pago: Pagado')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Pagar con Mercado Pago' })).not.toBeInTheDocument()
  })

  it('si Mercado Pago aún no tiene el pago, lo avisa y el pedido sigue pendiente', async () => {
    const user = userEvent.setup()
    guardarSesion('CLIENTE')
    obtenerPedido.mockResolvedValue(pendiente)
    verificarPago.mockResolvedValue(pendiente)
    renderPage('/pedidos/9')

    await user.click(await screen.findByRole('button', { name: 'Ya pagué: verificar pago' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('aún no registra un pago')
  })


  it('muestra el error si el pedido es de otro cliente (403)', async () => {
    obtenerPedido.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage('/pedidos/99')

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })

  it('muestra el código de seguimiento y el historial de estados', async () => {
    guardarSesion('CLIENTE')
    obtenerPedido.mockResolvedValue({
      ...pendiente, codigoPago: 'APROBADO', pago: 'Pagado', estado: 'Despachado', codigoSeguimiento: 'CX-12345678',
      historial: [
        { estado: 'En preparación', fecha: '2026-11-27T12:00:00Z', usuario: 'Ana', detalle: 'Pedido creado' },
        { estado: 'Despachado', fecha: '2026-11-28T12:00:00Z', usuario: 'Vendedor', detalle: 'Código de seguimiento: CX-12345678' },
      ],
    })
    renderPage('/pedidos/9')

    expect(await screen.findByText('CX-12345678')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Historial del pedido' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').some((li) => li.textContent.includes('Vendedor'))).toBe(true)
  })

  it('tiene el enlace al comprobante del pedido', async () => {
    guardarSesion('CLIENTE')
    obtenerPedido.mockResolvedValue(pendiente)
    renderPage('/pedidos/9')

    expect(await screen.findByRole('link', { name: 'Ver comprobante' })).toHaveAttribute('href', '/pedidos/9/comprobante')
  })
})