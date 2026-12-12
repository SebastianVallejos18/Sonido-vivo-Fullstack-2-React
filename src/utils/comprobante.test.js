import { desgloseIva, numeroComprobante } from './comprobante'

describe('comprobante', () => {
  it('separa el neto y el IVA (19%) de un total que ya lo incluye', () => {
    expect(desgloseIva(119000)).toEqual({ neto: 100000, iva: 19000 })
    // neto + iva siempre suma el total, aunque haya redondeo
    const { neto, iva } = desgloseIva(69993)
    expect(neto + iva).toBe(69993)
  })

  it('arma el número de comprobante con 6 dígitos', () => {
    expect(numeroComprobante(18)).toBe('000018')
    expect(numeroComprobante(123456)).toBe('123456')
  })
})