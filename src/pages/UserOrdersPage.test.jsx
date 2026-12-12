import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import UserOrdersPage from './UserOrdersPage'
import { obtenerPedidosDeUsuario } from '../services/pedidosService'
import { obtenerUsuarios } from '../services/usuariosService'

vi.mock('../services/pedidosService', () => ({ obtenerPedidosDeUsuario: vi.fn() }))
vi.mock('../services/usuariosService', () => ({ obtenerUsuarios: vi.fn() }))

const pedidos = [
  { id: 12, fecha: '2026-11-27T12:00:00Z', metodo: 'despacho', total: 129990, codigoEstado: 'ENTREGADO', estado: 'Entregado', codigoPago: 'APROBADO', pago: 'Pagado' },
  { id: 13, fecha: '2026-11-28T12:00:00Z', metodo: 'retiro', total: 5000, codigoEstado: 'ANULADO', estado: 'Anulado', codigoPago: 'RECHAZADO', pago: 'Pago rechazado' },
]

function renderPage(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/admin/usuarios/:id/pedidos" element={<UserOrdersPage />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('UserOrdersPage (historial de un usuario, solo ADMIN)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    obtenerUsuarios.mockResolvedValue([{ id: 3, nombre: 'Ana', correo: 'ana@correo.cl', rol: 'Cliente', activo: true }])
  })

  it('muestra los pedidos del usuario de la URL y el total pagado', async () => {
    obtenerPedidosDeUsuario.mockResolvedValue(pedidos)
    renderPage('/admin/usuarios/3/pedidos')

    expect(await screen.findByText('2 pedido(s) · Total pagado: $129.990')).toBeInTheDocument()
    expect(obtenerPedidosDeUsuario).toHaveBeenCalledWith('3')
    expect(screen.getByText('Ana (ana@correo.cl)')).toBeInTheDocument()
    expect(screen.getByText('#13')).toBeInTheDocument()
  })

  it('si la API falla muestra el error', async () => {
    obtenerPedidosDeUsuario.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage('/admin/usuarios/3/pedidos')

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })
})