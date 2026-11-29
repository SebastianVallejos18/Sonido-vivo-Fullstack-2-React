import { useEffect, useState } from "react";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import FiltroVentasForm from "../components/organisms/FiltroVentasForm";
import ResumenVentas from "../components/organisms/ResumenVentas";
import { obtenerResumenVentas } from "../services/pedidosService";
import { obtenerMensajeError } from "../services/authService";
import { rangoUltimosDias } from "../utils/reportes";

// Solo ADMIN: el dueño ve el resumen de ventas por período sin revisar cuadernos ni Excel
function VentasPage() {
  // Se calcula una sola vez, al entrar a la página
  const [filtrosIniciales] = useState(() => ({ ...rangoUltimosDias(30), agrupar: "dia" }));
  const [resumen, setResumen] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  function pedirResumen(filtros) {
    obtenerResumenVentas(filtros)
      .then((datos) => {
        setResumen(datos);
        setError("");
      })
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    pedirResumen(filtrosIniciales);
  }, [filtrosIniciales]);

  function handleFiltrar(filtros) {
    setCargando(true);
    pedirResumen(filtros);
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h2 className="mb-1">Resumen de ventas</h2>
          <p className="text-muted mb-4">
            Pedidos, montos y productos más vendidos en el período que elijas (últimos 30 días por defecto).
          </p>

          <FiltroVentasForm
            desde={filtrosIniciales.desde}
            hasta={filtrosIniciales.hasta}
            agrupar={filtrosIniciales.agrupar}
            onSubmit={handleFiltrar}
          />

          {error ? <div className="alert alert-danger" role="alert">{error}</div> : null}

          {cargando ? <p className="text-muted">Calculando resumen...</p> : null}

          {!cargando && resumen ? <ResumenVentas resumen={resumen} /> : null}
        </div>
      }
    />
  );
}

export default VentasPage;