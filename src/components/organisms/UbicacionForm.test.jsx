import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UbicacionForm from './UbicacionForm'

describe('UbicacionForm', () => {
  it('sin marcador no envía y pide hacer clic en el mapa', async () => {
    const onSubmit = vi.fn()
    render(<UbicacionForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Punto Quilpué')
    await userEvent.type(screen.getByLabelText('Dirección'), 'Av. Los Carrera 800')
    await userEvent.click(screen.getByRole('button', { name: 'Agregar punto de retiro' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Haz clic en el mapa para ubicar el marcador.')).toBeInTheDocument()
  })

  it('con marcador envía los datos junto con las coordenadas', async () => {
    const onSubmit = vi.fn()
    render(<UbicacionForm latitud={-33.04} longitud={-71.44} onSubmit={onSubmit} />)

    expect(screen.getByTestId('coordenadas')).toHaveTextContent('Marcador: -33.04, -71.44')
    await userEvent.type(screen.getByLabelText('Nombre'), 'Punto Quilpué')
    await userEvent.type(screen.getByLabelText('Dirección'), 'Av. Los Carrera 800')
    await userEvent.click(screen.getByRole('button', { name: 'Agregar punto de retiro' }))

    expect(onSubmit).toHaveBeenCalledWith({
      nombre: 'Punto Quilpué', direccion: 'Av. Los Carrera 800', horario: '', latitud: -33.04, longitud: -71.44,
    })
  })

  it('al editar carga los datos y permite cancelar', async () => {
    const onCancel = vi.fn()
    const tienda = { id: 1, nombre: 'Sonido Vivo - Tienda', direccion: 'Av. Valparaíso 650', horario: null }
    render(<UbicacionForm ubicacion={tienda} latitud={-33.0245} longitud={-71.555} onSubmit={vi.fn()} onCancel={onCancel} />)

    expect(screen.getByRole('heading', { name: 'Editar ubicación' })).toBeInTheDocument()
    expect(screen.getByLabelText('Dirección')).toHaveValue('Av. Valparaíso 650')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancel).toHaveBeenCalled()
  })
})