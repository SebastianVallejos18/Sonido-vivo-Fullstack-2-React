import { render, screen } from '@testing-library/react'
import ResumenVentas from './ResumenVentas'

const resumen = {
  desde: '2026-11-01', hasta: '2026-11-30', agrupar: 'dia',
  totales: { pedidos: 3, unidades: 6, monto: 100000, ticket_promedio: 33333 },
  por_periodo: [
    { periodo: '2026-11-15', pedidos: 2, monto: 70000 },
    { periodo: '2026-11-20', pedidos: 1, monto: 30000 },
  ],
  mas_vendidos: [{ producto_id: 1, nombre: 'Guitarra Folk', unidades: 5, monto: 50000 }],
}

describe('ResumenVentas', () => {
  it('muestra los totales del período con formato de pesos', () => {
    render(<ResumenVentas resumen={resumen} />)

    expect(screen.getByText('Monto vendido')).toBeInTheDocument()
    expect(screen.getByText('$100.000')).toBeInTheDocument()
    expect(screen.getByText('$33.333')).toBeInTheDocument()
  })

  it('lista las ventas por día y los productos más vendidos', () => {
    render(<ResumenVentas resumen={resumen} />)

    expect(screen.getByRole('heading', { name: 'Ventas por día' })).toBeInTheDocument()
    expect(screen.getByText('15-11-2026')).toBeInTheDocument()
    expect(screen.getByText('$70.000')).toBeInTheDocument()
    expect(screen.getByText('Guitarra Folk')).toBeInTheDocument()
    expect(screen.getByText('5 u.')).toBeInTheDocument()
  })

  it('avisa cuando no hay ventas en el período', () => {
    render(<ResumenVentas resumen={{ ...resumen, totales: { pedidos: 0, unidades: 0, monto: 0, ticket_promedio: 0 }, por_periodo: [], mas_vendidos: [] }} />)

    expect(screen.getByText('No hay ventas en el período seleccionado.')).toBeInTheDocument()
  })
})