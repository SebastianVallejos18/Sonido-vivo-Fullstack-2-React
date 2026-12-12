import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import StockCriticoPage from './StockCriticoPage'
import { obtenerStockCritico } from '../services/productosService'

vi.mock('../services/productosService', () => ({ obtenerStockCritico: vi.fn() }))

const criticos = [
  { id: 14, codigo: 'BT001', nombre: 'Batería Acústica 5 piezas', marca: 'Pearl', modelo: 'Roadshow', categoria: 'Baterías', stock: 0, stockMinimo: 3 },
  { id: 4, codigo: 'GA004', nombre: 'Guitarra Electroacústica', marca: 'Takamine', modelo: 'GN20CE', categoria: 'Guitarras Acústicas', stock: 2, stockMinimo: 3 },
]

function renderPage() {
  return render(
    <MemoryRouter>
      <StockCriticoPage />
    </MemoryRouter>
  )
}

describe('StockCriticoPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('muestra los productos en stock crítico que calcula el backend', async () => {
    obtenerStockCritico.mockResolvedValue(criticos)
    renderPage()

    expect(await screen.findByText('2 producto(s) por reponer')).toBeInTheDocument()
    expect(screen.getByText('BT001')).toBeInTheDocument()
    expect(screen.getByText('Agotado')).toBeInTheDocument()
    expect(screen.getByText('Takamine GN20CE')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inventario' })).toHaveAttribute('href', '/gestion/productos')
  })

  it('sugiere reponer hasta el doble del mínimo', async () => {
    obtenerStockCritico.mockResolvedValue([criticos[1]])
    renderPage()

    const fila = (await screen.findByText('GA004')).closest('tr')
    // stock 2, mínimo 3 -> reponer 3*2 - 2 = 4
    expect(fila.lastElementChild).toHaveTextContent('4')
  })

  it('sin productos críticos lo indica', async () => {
    obtenerStockCritico.mockResolvedValue([])
    renderPage()

    expect(await screen.findByText(/No hay productos en stock crítico/)).toBeInTheDocument()
  })

  it('si la API falla muestra el error', async () => {
    obtenerStockCritico.mockRejectedValue({ response: { status: 403, data: { error: 'Permiso insuficiente' } } })
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Permiso insuficiente')
  })
})