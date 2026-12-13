
import { validarPedido, validarUsuario, validarProducto, validarUbicacion, validarFiltroVentas, validarPerfil } from './validaciones'
const datosValidos = {
  nombre: 'Juan Pérez',
  correo: 'juan@correo.com',
  telefono: '+56912345678',
  metodo: 'retiro',
  direccion: '',
  ubicacionRetiro: '2',
}

describe('validarPedido', () => {
  it('devuelve un objeto vacío si los datos de un retiro son válidos', () => {
    expect(validarPedido(datosValidos)).toEqual({})
  })

  it('devuelve un objeto vacío si los datos de un despacho son válidos', () => {
    const datos = { ...datosValidos, metodo: 'despacho', direccion: 'Av. Libertad 123' }
    expect(validarPedido(datos)).toEqual({})
  })

  it('marca error si el nombre está vacío', () => {
    const errores = validarPedido({ ...datosValidos, nombre: '   ' })
    expect(errores.nombre).toBe('Por favor ingresa tu nombre.')
  })

  it('marca error si el correo es inválido', () => {
    const errores = validarPedido({ ...datosValidos, correo: 'correo-malo' })
    expect(errores.correo).toMatch(/Ingresa un correo válido/)
  })

  it.each([['12345'], ['812345678'], ['abcdefghi']])(
    'marca error con el teléfono inválido "%s"',
    (telefono) => {
      const errores = validarPedido({ ...datosValidos, telefono })
      expect(errores.telefono).toMatch(/número chileno válido/)
    }
  )

  it('acepta un teléfono con espacios', () => {
    const errores = validarPedido({ ...datosValidos, telefono: '+56 9 1234 5678' })
    expect(errores.telefono).toBeUndefined()
  })

  it('exige dirección si el método es despacho', () => {
    const errores = validarPedido({ ...datosValidos, metodo: 'despacho', direccion: '' })
    expect(errores.direccion).toMatch(/dirección de despacho/)
  })

  it('rechaza una dirección demasiado corta en despacho', () => {
    const errores = validarPedido({ ...datosValidos, metodo: 'despacho', direccion: 'Av' })
    expect(errores.direccion).toBeDefined()
  })

  it('exige elegir dónde retirar si el método es retiro', () => {
    const errores = validarPedido({ ...datosValidos, ubicacionRetiro: '' })
    expect(errores.ubicacionRetiro).toBe('Elige dónde quieres retirar tu pedido.')
  })

  it('no exige dirección si el método es retiro', () => {
    const errores = validarPedido({ ...datosValidos, metodo: 'retiro', direccion: '' })
    expect(errores.direccion).toBeUndefined()
  })

  it('acumula varios errores a la vez', () => {
    const errores = validarPedido({ nombre: '', correo: '', telefono: '', metodo: 'despacho', direccion: '' })
    expect(Object.keys(errores)).toHaveLength(4)
  })
})

describe('validarUsuario', () => {
  const usuarioValido = { nombre: 'Camila Rojas', correo: 'camila@correo.com', rol: 'Cliente' }

  it('devuelve un objeto vacío si los datos son válidos', () => {
    expect(validarUsuario(usuarioValido)).toEqual({})
  })

  it('marca error si el nombre está vacío', () => {
    const errores = validarUsuario({ ...usuarioValido, nombre: '  ' })
    expect(errores.nombre).toBe('Por favor ingresa el nombre.')
  })

  it('marca error si el correo es inválido', () => {
    const errores = validarUsuario({ ...usuarioValido, correo: 'correo-malo' })
    expect(errores.correo).toMatch(/Ingresa un correo válido/)
  })

  it('marca error si el rol no existe', () => {
    const errores = validarUsuario({ ...usuarioValido, rol: 'Superusuario' })
    expect(errores.rol).toBe('Selecciona un rol válido.')
  })

  it('marca error si la contraseña tiene menos de 8 caracteres (modo crear)', () => {
    const errores = validarUsuario({ ...usuarioValido, password: '123' })
    expect(errores.password).toBe('La contraseña debe tener al menos 8 caracteres.')
  })

  it('no pide contraseña si el dato no viene (modo editar)', () => {
    expect(validarUsuario(usuarioValido).password).toBeUndefined()
  })

  it('acepta los tres roles del sistema', () => {
    for (const rol of ['Administrador', 'Vendedor', 'Cliente']) {
      expect(validarUsuario({ ...usuarioValido, rol })).toEqual({})
    }
  })

  it('acumula varios errores a la vez', () => {
    const errores = validarUsuario({ nombre: '', correo: '', rol: '' })
    expect(Object.keys(errores)).toHaveLength(3)
  })



describe('validarProducto', () => {
  const categorias = ['Guitarras Acústicas', 'Bajos Eléctricos']
  const valido = {
    codigo: '', nombre: 'Ukelele Soprano', marca: '', modelo: '', descripcion: '', precio: '49990', stock: '5',
    stockMinimo: '3', descuento: '0', categoria: 'Guitarras Acústicas', imagen: '/guitarra.jpeg',
  }

  it('valida el código (opcional, hasta 10 letras/números/guiones) y el stock mínimo', () => {
    expect(validarProducto({ ...valido, codigo: 'UK-001' }, categorias)).toEqual({})
    const errores = validarProducto({ ...valido, codigo: 'código con espacios', stockMinimo: '-1' }, categorias)
    expect(errores.codigo).toBe('El código admite hasta 10 letras, números o guiones.')
    expect(errores.stockMinimo).toBe('El stock mínimo debe ser un número entero mayor o igual a 0.')
  })

  it('no marca errores con datos válidos', () => {
    expect(validarProducto(valido, categorias)).toEqual({})
  })

  it('marca nombre muy corto, precio con puntos y stock negativo', () => {
    const errores = validarProducto({ ...valido, nombre: 'U', precio: '49.990', stock: '-1' }, categorias)
    expect(errores.nombre).toBe('El nombre debe tener entre 2 y 100 caracteres.')
    expect(errores.precio).toBe('Ingresa un precio en pesos, sin puntos ni decimales.')
    expect(errores.stock).toBe('El stock debe ser un número entero mayor o igual a 0.')
  })

  it('acepta stock 0 pero no descuentos mayores a 90', () => {
    const errores = validarProducto({ ...valido, stock: '0', descuento: '95' }, categorias)
    expect(errores.stock).toBeUndefined()
    expect(errores.descuento).toBe('El descuento debe estar entre 0 y 90.')
  })

  it('exige una categoría de la lista', () => {
    expect(validarProducto({ ...valido, categoria: '' }, categorias).categoria).toBe('Selecciona una categoría.')
  })
})
})

describe('validarUbicacion', () => {
  const valida = {
    nombre: 'Punto Quilpué', direccion: 'Av. Los Carrera 800', horario: '', latitud: -33.04, longitud: -71.44,
  }

  it('acepta una ubicación con marcador', () => {
    expect(validarUbicacion(valida)).toEqual({})
  })

  it('valida el largo del nombre y de la dirección', () => {
    const errores = validarUbicacion({ ...valida, nombre: 'ab', direccion: 'x' })
    expect(errores.nombre).toBe('El nombre debe tener entre 3 y 100 caracteres.')
    expect(errores.direccion).toBe('La dirección debe tener entre 5 y 200 caracteres.')
  })

  it('limita el horario a 100 caracteres', () => {
    expect(validarUbicacion({ ...valida, horario: 'a'.repeat(101) }).horario).toBe('El horario puede tener hasta 100 caracteres.')
  })

  it('exige haber hecho clic en el mapa', () => {
    expect(validarUbicacion({ ...valida, latitud: undefined }).coordenadas).toBe('Haz clic en el mapa para ubicar el marcador.')
  })
})

describe('validarFiltroVentas', () => {
  it('acepta un rango válido', () => {
    expect(validarFiltroVentas({ desde: '2026-11-01', hasta: '2026-11-30' })).toEqual({})
  })

  it('exige ambas fechas', () => {
    const errores = validarFiltroVentas({ desde: '', hasta: '' })
    expect(errores.desde).toBe('Elige la fecha de inicio.')
    expect(errores.hasta).toBe('Elige la fecha de término.')
  })

  it('no permite un rango invertido', () => {
    expect(validarFiltroVentas({ desde: '2026-12-01', hasta: '2026-11-01' }).hasta)
      .toBe('La fecha de término no puede ser anterior a la de inicio.')
  })
})

describe('validarPerfil', () => {
  const valido = {
    nombre: 'Ana', correo: 'ana@correo.cl', telefono: '', direccion: '',
    passwordActual: '', passwordNueva: '', passwordConfirmar: '',
  }

  it('teléfono y dirección son opcionales; sin contraseña nueva no se valida la contraseña', () => {
    expect(validarPerfil(valido)).toEqual({})
    expect(validarPerfil({ ...valido, telefono: '+56 9 1234 5678' })).toEqual({})
  })

  it('rechaza un teléfono no chileno', () => {
    expect(validarPerfil({ ...valido, telefono: '1234' }).telefono).toBe('Ingresa un número chileno válido, ej: +56912345678')
  })

  it('para cambiar la contraseña pide la actual, 8 caracteres y que coincidan', () => {
    const errores = validarPerfil({ ...valido, passwordNueva: 'corta', passwordConfirmar: 'otra' })
    expect(errores.passwordActual).toBe('Ingresa tu contraseña actual para cambiarla.')
    expect(errores.passwordNueva).toBe('La nueva contraseña debe tener al menos 8 caracteres.')
    expect(errores.passwordConfirmar).toBe('Las contraseñas no coinciden.')
  })
})