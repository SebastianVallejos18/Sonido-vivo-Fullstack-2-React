import { urlComoLlegar, textoTipo, redondearCoordenada } from './ubicaciones'

describe('utils de ubicaciones', () => {
  it('arma el link de Google Maps con la ruta hasta la ubicación', () => {
    expect(urlComoLlegar({ latitud: -33.0245, longitud: -71.555 }))
      .toBe('https://www.google.com/maps/dir/?api=1&destination=-33.0245,-71.555')
  })

  it('traduce el tipo a texto', () => {
    expect(textoTipo('TIENDA')).toBe('Tienda física')
    expect(textoTipo('RETIRO')).toBe('Punto de retiro')
  })

  it('redondea la coordenada a 6 decimales', () => {
    expect(redondearCoordenada(-33.024512345678)).toBe(-33.024512)
  })
})