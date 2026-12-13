import { entradasOrdenadas, buscarEntrada, formatearFecha } from './blog'

describe('blog', () => {
  it('tiene al menos dos entradas, de la más nueva a la más antigua', () => {
    const entradas = entradasOrdenadas()
    expect(entradas.length).toBeGreaterThanOrEqual(2)
    expect(entradas[0].fecha >= entradas[1].fecha).toBe(true)
  })

  it('cada entrada tiene slug, título, resumen y contenido', () => {
    for (const entrada of entradasOrdenadas()) {
      expect(entrada.slug).toMatch(/^[a-z0-9-]+$/)
      expect(entrada.titulo).not.toBe('')
      expect(entrada.resumen).not.toBe('')
      expect(entrada.contenido.length).toBeGreaterThan(0)
    }
  })

  it('busca una entrada por su slug', () => {
    expect(buscarEntrada('cuidado-de-las-cuerdas').titulo).toBe('Cuida tus cuerdas y tu instrumento sonará mejor')
    expect(buscarEntrada('no-existe')).toBeUndefined()
  })

  it('formatea la fecha en español sin correrse de día', () => {
    expect(formatearFecha('2026-11-20')).toBe('20 de noviembre de 2026')
  })
})