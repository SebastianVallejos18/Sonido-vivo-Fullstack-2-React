import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import VentasPage from './VentasPage'
import { obtenerResumenVentas } from '../services/pedidosService'

vi.mock('../services/pedidosService', () => ({ obtenerResumenVentas: vi.fn() }))

const resumen = {
  desde: '2026-11-01', hasta: '2026-11-30', agrupar: 'dia',
  totales: { pedidos: 2, unidades: 3, monto: 80000, ticket_promedio: 40000 },
  por_periodo: [{ periodo: '2026-11-15', pedidos: 2, monto: 80000 }],
  mas_vendidos: [{ producto_id: 1, nombre: 'Guitarra Folk', unidades: 3, monto: 80000 }],
}

function renderPage() {
  return render(
    <MemoryRouter>
      <VentasPage />
    </MemoryRouter>
  )
}

describe('VentasPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    obtenerResumenVentas.mockResolvedValue(resumen)
  })

  it('al entrar carga los últimos 30 días agrupados por día', async () => {
    renderPage()

    expect(screen.getByText('Calculando resumen...')).toBeInTheDocument()
    expect(await screen.findByText('Guitarra Folk')).toBeInTheDocument()
    const filtros = obtenerResumenVentas.mock.calls[0][0]
    expect(filtros.agrupar).toBe('dia')
    expect(filtros.desde < filtros.hasta).toBe(true)
  })

  it('vuelve a pedir el resumen al cambiar la agrupación', async () => {
    renderPage()
    await screen.findByText('Guitarra Folk')

    await userEvent.selectOptions(screen.getByLabelText('Agrupar'), 'Por mes')
    await userEvent.click(screen.getByRole('button', { name: 'Ver resumen' }))

    expect(obtenerResumenVentas).toHaveBeenCalledTimes(2)
    expect(obtenerResumenVentas.mock.calls[1][0].agrupar).toBe('mes')
  })

  it('muestra el error de la API (por ejemplo, sin permiso)', async () => {
    obtenerResumenVentas.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })
})