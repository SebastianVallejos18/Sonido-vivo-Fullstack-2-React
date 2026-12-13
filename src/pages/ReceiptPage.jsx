import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import Receipt from "../components/organisms/Receipt";
import { obtenerPedido } from "../services/pedidosService";
import { obtenerMensajeError } from "../services/authService";

// Comprobante de un pedido: se puede volver a consultar cuando se quiera e imprimir.
// El backend decide quién puede verlo (el cliente dueño o el personal).
function ReceiptPage() {
  const { id } = useParams();
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerPedido(id)
      .then((datos) => setPedido(datos))
      .catch((e) => setError(obtenerMensajeError(e)));
  }, [id]);

  let contenido;
  if (error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else if (!pedido) {
    contenido = <p className="text-muted">Cargando comprobante...</p>;
  } else {
    contenido = <Receipt pedido={pedido} />;
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4" style={{ maxWidth: "52rem" }}>
          {contenido}
          {/* d-print-none: los botones no salen en la hoja impresa */}
          <div className="d-flex gap-2 mt-3 d-print-none">
            {pedido ? (
              <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                Imprimir o guardar en PDF
              </button>
            ) : null}
            <Link to={"/pedidos/" + id} className="btn btn-outline-secondary">Volver al pedido</Link>
          </div>
        </div>
      }
    />
  );
}

export default ReceiptPage;