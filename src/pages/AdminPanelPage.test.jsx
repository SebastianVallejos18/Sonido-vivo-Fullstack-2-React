import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminPanelPage from './AdminPanelPage'
import { obtenerResumenVentas, obtenerResumenEstados } from '../services/pedidosService'
import { obtenerStockCritico } from '../services/productosService'
import { obtenerUsuarios } from '../services/usuariosService'

vi.mock('../services/pedidosService', () => ({ obtenerResumenVentas: vi.fn(), obtenerResumenEstados: vi.fn() }))
vi.mock('../services/productosService', () => ({ obtenerStockCritico: vi.fn() }))
vi.mock('../services/usuariosService', () => ({ obtenerUsuarios: vi.fn() }))

const ventas = { totales: { pedidos: 4, unidades: 6, monto: 1450870, ticket_promedio: 362718 }, por_periodo: [], mas_vendidos: [] }
const estados = {
  total_pedidos: 7,
  por_estado: [
    { estado: 'EN_PREPARACION', pedidos: 3, monto: 0 }, { estado: 'DESPACHADO', pedidos: 2, monto: 0 },
    { estado: 'ENTREGADO', pedidos: 1, monto: 0 }, { estado: 'ANULADO', pedidos: 1, monto: 0 },
  ],
  por_pago: [{ estado: 'PENDIENTE', pedidos: 2, monto: 0 }, { estado: 'APROBADO', pedidos: 4, monto: 0 }, { estado: 'RECHAZADO', pedidos: 1, monto: 0 }],
}
const usuarios = [
  { id: 1, rol: 'Administrador', activo: true }, { id: 2, rol: 'Vendedor', activo: true },
  { id: 3, rol: 'Cliente', activo: true }, { id: 4, rol: 'Cliente', activo: true }, { id: 5, rol: 'Cliente', activo: false },
]

function renderPage() {
  return render(
    <MemoryRouter>
      <AdminPanelPage />
    </MemoryRouter>
  )
}

// Busca el número de la tarjeta con ese título
function valorDe(titulo) {
  return within(screen.getByText(titulo).parentElement).getByText(/./, { selector: '.fs-4' }).textContent
}

describe('AdminPanelPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    obtenerResumenVentas.mockResolvedValue(ventas)
    obtenerResumenEstados.mockResolvedValue(estados)
    obtenerStockCritico.mockResolvedValue([{ id: 1 }, { id: 2 }])
    obtenerUsuarios.mockResolvedValue(usuarios)
  })

  it('muestra el resumen del negocio con los datos de la API', async () => {
    renderPage()

    expect(await screen.findByText('Monto vendido')).toBeInTheDocument()
    expect(valorDe('Monto vendido')).toBe('$1.450.870')
    expect(valorDe('Pedidos pagados')).toBe('4')
    expect(valorDe('Pendientes de pago')).toBe('2')
    expect(valorDe('En preparación')).toBe('3')
    expect(valorDe('Productos en stock crítico')).toBe('2')
    expect(valorDe('Usuarios activos')).toBe('4')
    expect(valorDe('Clientes')).toBe('2')
    // Ventas y estados de los mismos últimos 30 días
    expect(obtenerResumenEstados.mock.calls[0][0].desde).toBe(obtenerResumenVentas.mock.calls[0][0].desde)
  })

  it('tiene accesos a cada sección del panel', async () => {
    renderPage()

    const secciones = await screen.findByRole('navigation', { name: 'Secciones del panel' })
    expect(within(secciones).getByRole('link', { name: /Stock crítico/ })).toHaveAttribute('href', '/gestion/stock-critico')
    expect(within(secciones).getAllByRole('link')).toHaveLength(6)
  })

  it('si la API falla muestra el error', async () => {
    obtenerUsuarios.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })
})