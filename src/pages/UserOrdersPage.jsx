import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import OrderTable from "../components/organisms/OrderTable";
import { obtenerPedidosDeUsuario } from "../services/pedidosService";
import { obtenerUsuarios } from "../services/usuariosService";
import { obtenerMensajeError } from "../services/authService";
import { formatearPrecio } from "../utils/precios";

// Solo ADMIN: historial de pedidos de un usuario (el id viene en la URL)
function UserOrdersPage() {
  const { id } = useParams();
  const [usuario, setUsuario] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([obtenerUsuarios(), obtenerPedidosDeUsuario(id)])
      .then(([usuarios, lista]) => {
        setUsuario(usuarios.find((elemento) => String(elemento.id) === id) || null);
        setPedidos(lista);
      })
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }, [id]);

  // Solo suman los pedidos pagados
  const totalPagado = pedidos
    .filter((pedido) => pedido.codigoPago === "APROBADO")
    .reduce((suma, pedido) => suma + pedido.total, 0);

  let contenido;
  if (cargando) {
    contenido = <p className="text-muted">Cargando historial...</p>;
  } else if (error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else {
    contenido = (
      <>
        <p className="fw-semibold">
          {pedidos.length} pedido(s) · Total pagado: {formatearPrecio(totalPagado)}
        </p>
        <OrderTable pedidos={pedidos} />
      </>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Historial de pedidos</h1>
          <p className="text-muted">
            {usuario ? usuario.nombre + " (" + usuario.correo + ")" : "Usuario #" + id}
          </p>
          {contenido}
          <Link to="/admin" className="btn btn-outline-secondary mt-3">Volver a usuarios</Link>
        </div>
      }
    />
  );
}

export default UserOrdersPage;