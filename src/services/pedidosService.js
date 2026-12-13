import { api } from "./api";
import { itemsParaApi, textoEstado, textoPago } from "../utils/pedidos";

// DTO de salida: lo que llega de la API -> lo que usan los componentes
function desdeApi(pedido) {
  return {
    id: pedido.id,
    fecha: pedido.creado_en,
    cliente: pedido.cliente,
    correo: pedido.email,
    metodo: pedido.metodo.toLowerCase(), // "despacho" | "retiro"
    direccion: pedido.direccion || "",
    telefono: pedido.telefono,
    codigoEstado: pedido.estado, // EN_PREPARACION, DESPACHADO, ENTREGADO
    estado: textoEstado(pedido.estado), // texto para mostrar
    codigoPago: pedido.estado_pago, // PENDIENTE, APROBADO, RECHAZADO
    pago: textoPago(pedido.estado_pago),
    total: pedido.total,
    codigoSeguimiento: pedido.codigo_seguimiento || "",
    items: pedido.items || [],
    // Cambios de estado (solo viene en el detalle de un pedido)
    historial: (pedido.historial || []).map((cambio) => ({
      estado: textoEstado(cambio.estado),
      codigoEstado: cambio.estado,
      fecha: cambio.creado_en,
      usuario: cambio.usuario || "Sistema",
      detalle: cambio.detalle || "",
    })),
    // Solo los pedidos con retiro traen la ubicación (misma forma que usa el mapa)
    retiro: pedido.ubicacion_retiro_id
      ? {
          id: pedido.ubicacion_retiro_id,
          tipo: pedido.retiro_tipo,
          nombre: pedido.retiro_nombre,
          direccion: pedido.retiro_direccion,
          latitud: pedido.retiro_latitud,
          longitud: pedido.retiro_longitud,
        }
      : null,
  };
}

// CREATE: el cliente sale del token; aquí solo van entrega, teléfono y productos
export async function crearPedido(datos, carrito) {
  const cuerpo = {
    metodo: datos.metodo.toUpperCase(),
    telefono: datos.telefono.trim().replaceAll(" ", ""),
    items: itemsParaApi(carrito),
  };
  if (datos.metodo === "despacho") {
    cuerpo.direccion = datos.direccion.trim();
  } else {
    cuerpo.ubicacion_retiro_id = Number(datos.ubicacionRetiro);
  }
  const respuesta = await api.post("/pedidos", cuerpo);
  return desdeApi(respuesta.data);
}

// READ: la API devuelve solo los del cliente, o todos si es vendedor/admin
export async function obtenerPedidos() {
  const respuesta = await api.get("/pedidos");
  return respuesta.data.map(desdeApi);
}

export async function obtenerPedido(id) {
  const respuesta = await api.get("/pedidos/" + id);
  return desdeApi(respuesta.data);
}

// Historial de pedidos de un usuario (solo ADMIN)
export async function obtenerPedidosDeUsuario(usuarioId) {
  const respuesta = await api.get("/pedidos", { params: { usuario_id: usuarioId } });
  return respuesta.data.map(desdeApi);
}

// UPDATE: solo vendedor/admin; el estado solo avanza.
// Al despachar se puede enviar el código de seguimiento del envío.
export async function cambiarEstado(id, codigoEstado, codigoSeguimiento) {
  const cuerpo = { estado: codigoEstado };
  if (codigoSeguimiento && codigoSeguimiento.trim()) {
    cuerpo.codigo_seguimiento = codigoSeguimiento.trim();
  }
  const respuesta = await api.patch("/pedidos/" + id + "/estado", cuerpo);
  return desdeApi(respuesta.data);
}

// Reporte (solo ADMIN): totales, ventas por día o mes y más vendidos
export async function obtenerResumenVentas(filtros) {
  const respuesta = await api.get("/pedidos/resumen", {
    params: { desde: filtros.desde, hasta: filtros.hasta, agrupar: filtros.agrupar },
  });
  return respuesta.data;
}

// Pedidos por estado de entrega y de pago en el período (solo ADMIN)
export async function obtenerResumenEstados(filtros) {
  const respuesta = await api.get("/pedidos/estados", {
    params: { desde: filtros.desde, hasta: filtros.hasta },
  });
  const datos = respuesta.data;
  return {
    ...datos,
    por_estado: datos.por_estado.map((fila) => ({ ...fila, texto: textoEstado(fila.estado) })),
    por_pago: datos.por_pago.map((fila) => ({ ...fila, texto: textoPago(fila.estado) })),
  };
}

// ---------- Pago con Mercado Pago ----------
// Pide al backend el cobro del pedido y devuelve el link de pago de Mercado Pago
export async function crearPago(pedidoId) {
  const respuesta = await api.post("/pagos/preferencia", { pedido_id: pedidoId });
  return respuesta.data.init_point;
}
// Al volver de Mercado Pago: el backend consulta el pago y actualiza el pedido
export async function confirmarPago(pagoId) {
  const respuesta = await api.post("/pagos/confirmar", { pago_id: pagoId });
  return desdeApi(respuesta.data);
}

// Si el cliente no volvió a la tienda después de pagar: el backend busca el pago del pedido
export async function verificarPago(pedidoId) {
  const respuesta = await api.post("/pagos/verificar", { pedido_id: pedidoId });
  return desdeApi(respuesta.data);
}



// Lleva al navegador a la página de pago (en las pruebas se reemplaza)
export function irAlPago(url) {
  window.location.assign(url);
}