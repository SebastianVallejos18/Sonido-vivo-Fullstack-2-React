import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import { obtenerCarrito, vaciarCarrito } from "../services/carritoService";
import { crearPedido, crearPago, irAlPago } from "../services/pedidosService";
import { calcularTotal } from "../utils/precios";
import OrderForm from "../components/organisms/OrderForm";
import OrderSuccess from "../components/molecules/OrderSuccess";
import OrderSummary from "../components/molecules/OrderSummary";
import { obtenerSesion, obtenerMensajeError, obtenerPerfil } from "../services/authService";
import { obtenerUbicaciones } from "../services/ubicacionesService";

function CheckoutPage() {
  const [items] = useState(obtenerCarrito);
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState("");
  const [ubicaciones, setUbicaciones] = useState([]);
  const sesion = obtenerSesion();

  // Teléfono y dirección guardados en el perfil, para no escribirlos en cada compra
  const [perfil, setPerfil] = useState(null);
  useEffect(() => {
    obtenerPerfil()
      .then((datos) => setPerfil(datos))
      .catch(() => setPerfil(null));
  }, []);

  // Tienda y puntos de retiro para la opción "Retiro en tienda".
  // Si fallan, igual se puede comprar con despacho.
  useEffect(() => {
    obtenerUbicaciones()
      .then((lista) => setUbicaciones(lista))
      .catch(() => setUbicaciones([]));
  }, []);

    // 1) El pedido se crea en la API (reserva el stock); si falla (ej: sin stock), el carrito no se toca.
  // 2) Se pide el cobro y se va a pagar a Mercado Pago.
  async function handleSubmit(datos) {
    let nuevoPedido;
    try {
      nuevoPedido = await crearPedido(datos, items);
      vaciarCarrito();
    } catch (e) {
      setError(e.response ? obtenerMensajeError(e) : e.message);
      return;
    }
    try {
      irAlPago(await crearPago(nuevoPedido.id));
    } catch {
      // El pedido quedó guardado: se puede pagar después desde su detalle
      setPedido(nuevoPedido);
      setError("No se pudo abrir Mercado Pago. Tu pedido quedó reservado: puedes pagarlo desde Mis pedidos.");
    }
  }

  let contenido;

    if (pedido) {
    contenido = (
      <>
        {error ? (
          <div className="container mt-4 alert alert-warning" role="alert">{error}</div>
        ) : null}
        <OrderSuccess pedido={pedido} />
      </>
    );
  } else if (items.length === 0) {
    contenido = (
      <section className="container text-center my-5">
        <h1 className="h2 mb-3">No hay productos para confirmar</h1>
        <p className="mb-4">
          Agrega productos a tu carrito antes de confirmar un pedido.
        </p>
        <Link to="/catalogo" className="btn btn-primary">
          Ver productos
        </Link>
      </section>
    );
  } else {
    contenido = (
      <div className="container my-4">
        <h1 className="h2 mb-4">Confirmar pedido</h1>
        {error ? (
          <div className="alert alert-danger" role="alert">{error}</div>
        ) : null}
        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <OrderForm
              onSubmit={handleSubmit}
              ubicaciones={ubicaciones}
              nombre={sesion ? sesion.usuario.nombre : ""}
              correo={sesion ? sesion.usuario.email : ""}
              telefono={perfil ? perfil.telefono : ""}
              direccion={perfil ? perfil.direccion : ""}
            />
          </div>
          <div className="col-12 col-lg-5">
            <OrderSummary items={items} total={calcularTotal(items)} />
          </div>
        </div>
      </div>
    );
  }

  return <HomePageTemplate content={contenido} />;
}

export default CheckoutPage;