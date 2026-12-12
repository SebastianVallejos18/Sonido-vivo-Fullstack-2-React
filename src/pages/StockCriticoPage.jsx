import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import CriticalStockTable from "../components/organisms/CriticalStockTable";
import { obtenerStockCritico } from "../services/productosService";
import { obtenerMensajeError } from "../services/authService";

// VENDEDOR y ADMIN: productos que hay que reponer, calculados con el stock real de la base
function StockCriticoPage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerStockCritico()
      .then((lista) => setProductos(lista))
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }, []);

  let contenido;
  if (cargando) {
    contenido = <p className="text-muted">Cargando stock crítico...</p>;
  } else if (error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else {
    contenido = <CriticalStockTable productos={productos} />;
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Stock crítico</h1>
          <p className="text-muted">
            Productos con stock igual o menor a su stock mínimo. Para reponer o cambiar el mínimo, edítalos en{" "}
            <Link to="/gestion/productos">Inventario</Link>.
          </p>
          {!cargando && !error ? (
            <p className="fw-semibold">{productos.length} producto(s) por reponer</p>
          ) : null}
          {contenido}
        </div>
      }
    />
  );
}

export default StockCriticoPage;