import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FiltroVentasForm from './FiltroVentasForm'

describe('FiltroVentasForm', () => {
  it('envía el período y la agrupación que espera la API', async () => {
    const onSubmit = vi.fn()
    render(<FiltroVentasForm desde="2026-11-01" hasta="2026-11-28" agrupar="dia" onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Desde'), { target: { value: '2026-01-01' } })
    await userEvent.selectOptions(screen.getByLabelText('Agrupar'), 'Por mes')
    await userEvent.click(screen.getByRole('button', { name: 'Ver resumen' }))

    expect(onSubmit).toHaveBeenCalledWith({ desde: '2026-01-01', hasta: '2026-11-28', agrupar: 'mes' })
  })

  it('no envía si el rango está invertido', async () => {
    const onSubmit = vi.fn()
    render(<FiltroVentasForm desde="2026-12-01" hasta="2026-11-01" agrupar="dia" onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: 'Ver resumen' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('La fecha de término no puede ser anterior a la de inicio.')).toBeInTheDocument()
  })
})