import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import { obtenerMensajeError, obtenerSesion } from "../services/authService";
import { formatearPrecio } from "../utils/precios";
import { urlComoLlegar } from "../utils/ubicaciones";
import MapaTienda from "../components/organisms/MapaTienda";
import OrderHistory from "../components/organisms/OrderHistory";
import { obtenerPedido, crearPago, irAlPago, verificarPago } from "../services/pedidosService";

// Detalle de un pedido. Si un cliente abre uno ajeno, la API responde 403.
function OrderDetailPage() {
  const params = useParams();
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState("");
  const [errorPago, setErrorPago] = useState("");
  const sesion = obtenerSesion();

  useEffect(() => {
    obtenerPedido(params.id)
      .then((encontrado) => setPedido(encontrado))
      .catch((e) => setError(obtenerMensajeError(e)));
  }, [params.id]);

  // Un pedido que quedó pendiente (ej: el cliente cerró Mercado Pago) se puede pagar después
  async function handlePagar() {
    try {
      irAlPago(await crearPago(pedido.id));
    } catch (e) {
      setErrorPago(obtenerMensajeError(e));
    }
  }

    // Si ya pagó pero no volvió a la tienda: se le pregunta a Mercado Pago por este pedido
  async function handleVerificar() {
    try {
      const actualizado = await verificarPago(pedido.id);
      setPedido(actualizado);
      setErrorPago(actualizado.codigoPago === "PENDIENTE" ? "Mercado Pago aún no registra un pago para este pedido." : "");
    } catch (e) {
      setErrorPago(obtenerMensajeError(e));
    }
  }

  let contenido;
  if (error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else if (!pedido) {
    contenido = <p className="text-muted">Cargando pedido...</p>;
  } else {
    contenido = (
      <div className="card shadow-sm p-4">
        <h1 className="h4 mb-3">Pedido #{pedido.id}</h1>
        <p className="mb-1">Cliente: {pedido.cliente} ({pedido.correo})</p>
        <p className="mb-1">Teléfono: {pedido.telefono}</p>
        <p className="mb-1">
          {pedido.metodo === "despacho" ? "Despacho a: " + pedido.direccion : "Retiro en tienda"}
        </p>
       <p className="mb-1">Estado: {pedido.estado}</p>
       <p className="mb-3">Pago: {pedido.pago}</p>
        {pedido.codigoSeguimiento ? (
          <p className="mb-3">
            Código de seguimiento: <strong>{pedido.codigoSeguimiento}</strong>
          </p>
        ) : null}
        {sesion?.usuario.rol === "CLIENTE" && pedido.codigoPago === "PENDIENTE" ? (
          <div className="mb-3">
            {errorPago ? <div className="alert alert-danger" role="alert">{errorPago}</div> : null}
            <button type="button" className="btn btn-primary me-2" onClick={handlePagar}>
              Pagar con Mercado Pago
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={handleVerificar}>
              Ya pagué: verificar pago
            </button>
          </div>
        ) : null}

        {pedido.retiro ? (
          <div className="mb-3">
            <p className="mb-1">
              Retira en: <strong>{pedido.retiro.nombre}</strong>, {pedido.retiro.direccion}
            </p>
            <a
              href={urlComoLlegar(pedido.retiro)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm mb-2"
            >
              Cómo llegar
            </a>
            <MapaTienda ubicaciones={[pedido.retiro]} altura="260px" />
          </div>
        ) : null}

        <ul className="list-group mb-3">
          {pedido.items.map((item) => (
            <li key={item.producto_id} className="list-group-item d-flex justify-content-between">
              <span>{item.cantidad} x {item.nombre}</span>
              <span>{formatearPrecio(item.precio_unitario * item.cantidad)}</span>
            </li>
          ))}
        </ul>

        <p className="h5 mb-3">Total: {formatearPrecio(pedido.total)}</p>
        <Link to={"/pedidos/" + pedido.id + "/comprobante"} className="btn btn-outline-primary mb-4">
          Ver comprobante
        </Link>

        <OrderHistory historial={pedido.historial} />
      </div>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          {contenido}
          <Link to="/" className="btn btn-outline-secondary mt-3">Volver al inicio</Link>
        </div>
      }
    />
  );
}

export default OrderDetailPage;