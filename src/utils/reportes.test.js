import { fechaComoTexto, rangoUltimosDias, textoPeriodo, porcentaje } from './reportes'

describe('utils de reportes', () => {
  it('formatea una fecha como AAAA-MM-DD', () => {
    expect(fechaComoTexto(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('el rango de los últimos 30 días incluye hoy', () => {
    expect(rangoUltimosDias(30, new Date(2026, 10, 28))).toEqual({ desde: '2026-10-30', hasta: '2026-11-28' })
  })

  it('muestra el período por día o por mes en texto', () => {
    expect(textoPeriodo('2026-11-28')).toBe('28-11-2026')
    expect(textoPeriodo('2026-11')).toBe('noviembre 2026')
  })

  it('calcula el ancho de la barra respecto del máximo', () => {
    expect(porcentaje(50, 200)).toBe(25)
    expect(porcentaje(10, 0)).toBe(0)
  })
})