import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import { confirmarPago } from "../services/pedidosService";
import { obtenerMensajeError } from "../services/authService";
import { formatearPrecio } from "../utils/precios";

// Título y color según cómo terminó el pago
const RESULTADO = {
  APROBADO: { titulo: "¡Pago aprobado!", clase: "alert-success", texto: "Tu pedido ya está pagado y en preparación." },
  RECHAZADO: { titulo: "Pago rechazado", clase: "alert-danger", texto: "El pedido se anuló y los productos volvieron al stock. Puedes intentar la compra otra vez." },
  PENDIENTE: { titulo: "Pago pendiente", clase: "alert-warning", texto: "Mercado Pago aún no confirma el pago. Revisa el estado en Mis pedidos." },
};

// Mercado Pago devuelve aquí al cliente con ?payment_id=...
// La página no decide nada: le pide al backend que consulte el pago a Mercado Pago.
function PagoResultadoPage() {
  const [parametros] = useSearchParams();
  const pagoId = parametros.get("payment_id");
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState(pagoId ? "" : "No se completó el pago. Tu pedido quedó reservado: puedes pagarlo desde Mis pedidos.");

  useEffect(() => {
    if (!pagoId) return;
    confirmarPago(pagoId)
      .then((actualizado) => setPedido(actualizado))
      .catch((e) => setError(obtenerMensajeError(e)));
  }, [pagoId]);

  let contenido;
  if (error) {
    contenido = <div className="alert alert-warning" role="alert">{error}</div>;
  } else if (!pedido) {
    contenido = <p className="text-muted">Confirmando el pago con Mercado Pago...</p>;
  } else {
    const resultado = RESULTADO[pedido.codigoPago];
    contenido = (
      <div className={"alert " + resultado.clase} role="status">
        <h1 className="h4">{resultado.titulo}</h1>
        <p className="mb-1">Pedido #{pedido.id} · {formatearPrecio(pedido.total)}</p>
        <p className="mb-0">{resultado.texto}</p>
      </div>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          {contenido}
          {pedido && pedido.codigoPago === "APROBADO" ? (
            <Link to={"/pedidos/" + pedido.id + "/comprobante"} className="btn btn-success mt-2 me-2">
              Ver comprobante
            </Link>
          ) : null}
          <Link to="/mis-pedidos" className="btn btn-primary mt-2">Ver mis pedidos</Link>
        </div>
      }
    />
  );
}

export default PagoResultadoPage;