import { api } from './api'
import { crearPedido, obtenerPedidos, obtenerPedido, cambiarEstado, obtenerResumenVentas, crearPago, confirmarPago, verificarPago, obtenerPedidosDeUsuario} from './pedidosService'

vi.mock('./api', () => ({ api: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))

const pedidoApi = {
  id: 7, usuario_id: 3, cliente: 'Ana', email: 'ana@correo.cl', metodo: 'DESPACHO',
  direccion: 'Av. Libertad 123', telefono: '+56912345678', estado: 'EN_PREPARACION',
  total: 259980, creado_en: '2026-11-27T04:41:36.093Z',
  items: [{ producto_id: 5, nombre: 'Guitarra', imagen: '/g.jpeg', cantidad: 2, precio_unitario: 129990 }],
}

describe('pedidosService (API con Axios)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('crearPedido hace POST /pedidos con el formato de la API (despacho)', async () => {
    api.post.mockResolvedValue({ data: pedidoApi })

    const pedido = await crearPedido(
      { nombre: 'Ana', correo: 'ana@correo.cl', telefono: '+569 1234 5678', metodo: 'despacho', direccion: ' Av. Libertad 123 ' },
      [{ id: 5, nombre: 'Guitarra', precio: '$129.990', cantidad: 2 }]
    )

    expect(api.post).toHaveBeenCalledWith('/pedidos', {
      metodo: 'DESPACHO',
      telefono: '+56912345678',
      direccion: 'Av. Libertad 123',
      items: [{ producto_id: 5, cantidad: 2 }],
    })
    expect(pedido).toMatchObject({ id: 7, metodo: 'despacho', estado: 'En preparación', codigoEstado: 'EN_PREPARACION', total: 259980 })
  })

  it('crearPedido con retiro envía el punto elegido y no la dirección', async () => {
    api.post.mockResolvedValue({
      data: {
        ...pedidoApi, metodo: 'RETIRO', direccion: null, ubicacion_retiro_id: 2, retiro_tipo: 'RETIRO',
        retiro_nombre: 'Punto Reñaca', retiro_direccion: 'Av. Borgoño 14800', retiro_latitud: -32.975, retiro_longitud: -71.54,
      },
    })

    const pedido = await crearPedido(
      { telefono: '+56912345678', metodo: 'retiro', direccion: '', ubicacionRetiro: '2' },
      [{ id: 5, cantidad: 1 }]
    )

    expect(api.post.mock.calls[0][1]).not.toHaveProperty('direccion')
    expect(api.post.mock.calls[0][1].ubicacion_retiro_id).toBe(2)
    expect(pedido.direccion).toBe('')
    expect(pedido.retiro).toEqual({
      id: 2, tipo: 'RETIRO', nombre: 'Punto Reñaca', direccion: 'Av. Borgoño 14800', latitud: -32.975, longitud: -71.54,
    })
  })

  it('crearPedido no llama a la API si el carrito tiene productos sin id', async () => {
    await expect(
      crearPedido({ telefono: '+56912345678', metodo: 'retiro' }, [{ nombre: 'Viejo', cantidad: 1 }])
    ).rejects.toThrow(/productos antiguos/)
    expect(api.post).not.toHaveBeenCalled()
  })

  it('obtenerPedidos hace GET /pedidos', async () => {
    api.get.mockResolvedValue({ data: [pedidoApi] })

    const pedidos = await obtenerPedidos()

    expect(api.get).toHaveBeenCalledWith('/pedidos')
    expect(pedidos[0].cliente).toBe('Ana')
  })

  it('obtenerPedido hace GET /pedidos/:id e incluye los productos', async () => {
    api.get.mockResolvedValue({ data: pedidoApi })

    const pedido = await obtenerPedido(7)

    expect(api.get).toHaveBeenCalledWith('/pedidos/7')
    expect(pedido.items).toHaveLength(1)
  })

  it('cambiarEstado hace PATCH /pedidos/:id/estado', async () => {
    api.patch.mockResolvedValue({ data: { ...pedidoApi, estado: 'DESPACHADO' } })

    const pedido = await cambiarEstado(7, 'DESPACHADO')

    expect(api.patch).toHaveBeenCalledWith('/pedidos/7/estado', { estado: 'DESPACHADO' })
    expect(pedido.estado).toBe('Despachado')
  })

  it('cambiarEstado envía el código de seguimiento solo si se escribió', async () => {
    api.patch.mockResolvedValue({ data: { ...pedidoApi, estado: 'DESPACHADO', codigo_seguimiento: 'CX-1234' } })

    const pedido = await cambiarEstado(7, 'DESPACHADO', ' CX-1234 ')
    await cambiarEstado(7, 'DESPACHADO', '  ')

    expect(api.patch.mock.calls[0][1]).toEqual({ estado: 'DESPACHADO', codigo_seguimiento: 'CX-1234' })
    expect(api.patch.mock.calls[1][1]).toEqual({ estado: 'DESPACHADO' })
    expect(pedido.codigoSeguimiento).toBe('CX-1234')
  })

  it('el detalle trae el historial de estados con texto, fecha y quién lo cambió', async () => {
    api.get.mockResolvedValue({
      data: {
        ...pedidoApi,
        historial: [
          { estado: 'EN_PREPARACION', detalle: 'Pedido creado', usuario: 'Ana', creado_en: '2026-11-27T04:41:36Z' },
          { estado: 'ANULADO', detalle: null, usuario: null, creado_en: '2026-11-28T10:00:00Z' },
        ],
      },
    })

    const pedido = await obtenerPedido(7)

    expect(pedido.historial).toEqual([
      { estado: 'En preparación', codigoEstado: 'EN_PREPARACION', fecha: '2026-11-27T04:41:36Z', usuario: 'Ana', detalle: 'Pedido creado' },
      { estado: 'Anulado', codigoEstado: 'ANULADO', fecha: '2026-11-28T10:00:00Z', usuario: 'Sistema', detalle: '' },
    ])
  })

  it('obtenerPedidosDeUsuario pide GET /pedidos?usuario_id=', async () => {
    api.get.mockResolvedValue({ data: [pedidoApi] })

    const pedidos = await obtenerPedidosDeUsuario('3')

    expect(api.get).toHaveBeenCalledWith('/pedidos', { params: { usuario_id: '3' } })
    expect(pedidos[0].id).toBe(7)
  })

  it('obtenerResumenVentas pide GET /pedidos/resumen con el período', async () => {
    api.get.mockResolvedValue({ data: { totales: { pedidos: 1 } } })

    const resumen = await obtenerResumenVentas({ desde: '2026-11-01', hasta: '2026-11-30', agrupar: 'mes' })

    expect(api.get).toHaveBeenCalledWith('/pedidos/resumen', {
      params: { desde: '2026-11-01', hasta: '2026-11-30', agrupar: 'mes' },
    })
    expect(resumen.totales.pedidos).toBe(1)
  })
})

  it('crearPago hace POST /pagos/preferencia y devuelve el link de Mercado Pago', async () => {
    api.post.mockResolvedValue({ data: { preferencia_id: 'pref-1', init_point: 'https://www.mercadopago.cl/checkout?pref_id=pref-1' } })

    const link = await crearPago(7)

    expect(api.post).toHaveBeenCalledWith('/pagos/preferencia', { pedido_id: 7 })
    expect(link).toBe('https://www.mercadopago.cl/checkout?pref_id=pref-1')
  })

  it('verificarPago hace POST /pagos/verificar con el id del pedido', async () => {
    api.post.mockResolvedValue({ data: { ...pedidoApi, estado_pago: 'APROBADO' } })

    const pedido = await verificarPago(7)

    expect(api.post).toHaveBeenCalledWith('/pagos/verificar', { pedido_id: 7 })
    expect(pedido.codigoPago).toBe('APROBADO')
  })



  it('confirmarPago hace POST /pagos/confirmar y trae el estado del pago', async () => {
    api.post.mockResolvedValue({ data: { ...pedidoApi, estado_pago: 'APROBADO' } })

    const pedido = await confirmarPago('123456')

    expect(api.post).toHaveBeenCalledWith('/pagos/confirmar', { pago_id: '123456' })
    expect(pedido).toMatchObject({ id: 7, codigoPago: 'APROBADO', pago: 'Pagado' })
  })
