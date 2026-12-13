import roles from "../data/roles";

const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const patronTelefono = /^(\+?56)?9\d{8}$/;

export function validarPedido(datos) {
  const errores = {};

  if (datos.nombre.trim() === "") {
    errores.nombre = "Por favor ingresa tu nombre.";
  }

  if (!patronCorreo.test(datos.correo.trim())) {
    errores.correo = "Ingresa un correo válido, ej: nombre@dominio.com";
  }

  const telefonoLimpio = datos.telefono.trim().replaceAll(" ", "");
  if (!patronTelefono.test(telefonoLimpio)) {
    errores.telefono = "Ingresa un número chileno válido, ej: +56912345678";
  }

  if (datos.metodo === "despacho" && datos.direccion.trim().length < 5) {
    errores.direccion = "Ingresa una dirección de despacho (mínimo 5 caracteres).";
  }

  if (datos.metodo === "retiro" && !datos.ubicacionRetiro) {
    errores.ubicacionRetiro = "Elige dónde quieres retirar tu pedido.";
  }

  return errores;
}

// Perfil propio: teléfono y dirección son opcionales; la contraseña solo si se quiere cambiar
export function validarPerfil(datos) {
  const errores = {};

  if (datos.nombre.trim().length < 2) {
    errores.nombre = "El nombre debe tener al menos 2 caracteres.";
  }

  if (!patronCorreo.test(datos.correo.trim())) {
    errores.correo = "Ingresa un correo válido, ej: nombre@dominio.com";
  }

  const telefonoLimpio = datos.telefono.trim().replaceAll(" ", "");
  if (telefonoLimpio && !patronTelefono.test(telefonoLimpio)) {
    errores.telefono = "Ingresa un número chileno válido, ej: +56912345678";
  }

  if (datos.direccion.trim().length > 200) {
    errores.direccion = "La dirección admite hasta 200 caracteres.";
  }

  if (datos.passwordNueva) {
    if (!datos.passwordActual) {
      errores.passwordActual = "Ingresa tu contraseña actual para cambiarla.";
    }
    if (datos.passwordNueva.length < 8) {
      errores.passwordNueva = "La nueva contraseña debe tener al menos 8 caracteres.";
    }
    if (datos.passwordNueva !== datos.passwordConfirmar) {
      errores.passwordConfirmar = "Las contraseñas no coinciden.";
    }
  }

  return errores;
}

export function validarUsuario(datos) {
  const errores = {};

  if (datos.nombre.trim() === "") {
    errores.nombre = "Por favor ingresa el nombre.";
  }

  if (!patronCorreo.test(datos.correo.trim())) {
    errores.correo = "Ingresa un correo válido, ej: nombre@dominio.com";
  }

  if (!roles.includes(datos.rol)) {
    errores.rol = "Selecciona un rol válido.";
  }

  // La contraseña solo se pide al crear (al editar el formulario no la trae)
  if (datos.password !== undefined && datos.password.length < 8) {
    errores.password = "La contraseña debe tener al menos 8 caracteres.";
  }

  return errores;
}

export function validarProducto(datos, categorias) {
  const errores = {};
  const nombre = datos.nombre.trim();

  if (nombre.length < 2 || nombre.length > 100) {
    errores.nombre = "El nombre debe tener entre 2 y 100 caracteres.";
  }

  if (!/^\d+$/.test(String(datos.precio))) {
    errores.precio = "Ingresa un precio en pesos, sin puntos ni decimales.";
  }

  if (!/^\d+$/.test(String(datos.stock))) {
    errores.stock = "El stock debe ser un número entero mayor o igual a 0.";
  }

  if (!/^\d+$/.test(String(datos.stockMinimo))) {
    errores.stockMinimo = "El stock mínimo debe ser un número entero mayor o igual a 0.";
  }

  // El código es opcional; si viene, máximo 10 letras, números o guiones (ej: GA001)
  if (datos.codigo.trim() && !/^[A-Za-z0-9-]{1,10}$/.test(datos.codigo.trim())) {
    errores.codigo = "El código admite hasta 10 letras, números o guiones.";
  }

  const descuento = String(datos.descuento);
  if (!/^\d+$/.test(descuento) || Number(descuento) > 90) {
    errores.descuento = "El descuento debe estar entre 0 y 90.";
  }

  if (!categorias.includes(datos.categoria)) {
    errores.categoria = "Selecciona una categoría.";
  }

  return errores;
}

// latitud y longitud vienen del clic en el mapa (números), no de un input
export function validarUbicacion(datos) {
  const errores = {};
  const nombre = datos.nombre.trim();
  const direccion = datos.direccion.trim();

  if (nombre.length < 3 || nombre.length > 100) {
    errores.nombre = "El nombre debe tener entre 3 y 100 caracteres.";
  }

  if (direccion.length < 5 || direccion.length > 200) {
    errores.direccion = "La dirección debe tener entre 5 y 200 caracteres.";
  }

  if (datos.horario.trim().length > 100) {
    errores.horario = "El horario puede tener hasta 100 caracteres.";
  }

  if (typeof datos.latitud !== "number" || typeof datos.longitud !== "number") {
    errores.coordenadas = "Haz clic en el mapa para ubicar el marcador.";
  }

  return errores;
}

// Filtro del resumen de ventas: dos fechas AAAA-MM-DD y desde <= hasta
export function validarFiltroVentas(datos) {
  const errores = {};

  if (!datos.desde) {
    errores.desde = "Elige la fecha de inicio.";
  }

  if (!datos.hasta) {
    errores.hasta = "Elige la fecha de término.";
  }

  if (datos.desde && datos.hasta && datos.desde > datos.hasta) {
    errores.hasta = "La fecha de término no puede ser anterior a la de inicio.";
  }

  return errores;
}