import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import Indicador from "../components/molecules/Indicador";
import { obtenerResumenVentas, obtenerResumenEstados } from "../services/pedidosService";
import { obtenerStockCritico } from "../services/productosService";
import { obtenerUsuarios } from "../services/usuariosService";
import { obtenerMensajeError } from "../services/authService";
import { formatearPrecio } from "../utils/precios";
import { rangoUltimosDias } from "../utils/reportes";

// Cantidad de pedidos de un estado (las listas de la API traen todos los estados, incluso con 0)
function contar(filas, estado) {
  const fila = filas.find((elemento) => elemento.estado === estado);
  return fila ? fila.pedidos : 0;
}

// Accesos directos a cada sección del panel
const SECCIONES = [
  { ruta: "/vendedor/pedidos", titulo: "Pedidos", texto: "Avanzar estados y revisar pagos" },
  { ruta: "/gestion/productos", titulo: "Inventario", texto: "Productos, precios y stock" },
  { ruta: "/gestion/categorias", titulo: "Categorías", texto: "Organizar el catálogo" },
  { ruta: "/gestion/stock-critico", titulo: "Stock crítico", texto: "Productos por reponer" },
  { ruta: "/reportes/ventas", titulo: "Reportes", texto: "Ventas y pedidos por estado" },
  { ruta: "/admin", titulo: "Usuarios", texto: "Cuentas y roles" },
  { ruta: "/gestion/ubicaciones", titulo: "Ubicaciones", texto: "Tienda y puntos de retiro" },
];

// Solo ADMIN: resumen del negocio de los últimos 30 días con datos reales de la API
function AdminPanelPage() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const rango = rangoUltimosDias(30);
    Promise.all([
      obtenerResumenVentas({ ...rango, agrupar: "dia" }),
      obtenerResumenEstados(rango),
      obtenerStockCritico(),
      obtenerUsuarios(),
    ])
      .then(([ventas, estados, criticos, usuarios]) => setDatos({ ventas, estados, criticos, usuarios }))
      .catch((e) => setError(obtenerMensajeError(e)));
  }, []);

  let contenido;
  if (error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else if (!datos) {
    contenido = <p className="text-muted">Cargando resumen...</p>;
  } else {
    const activos = datos.usuarios.filter((usuario) => usuario.activo);
    contenido = (
      <>
        <h3 className="h5 mb-3">Últimos 30 días</h3>
        <div className="row g-3 mb-4">
          <Indicador titulo="Monto vendido" valor={formatearPrecio(datos.ventas.totales.monto)} />
          <Indicador titulo="Pedidos pagados" valor={datos.ventas.totales.pedidos} />
          <Indicador titulo="Pendientes de pago" valor={contar(datos.estados.por_pago, "PENDIENTE")} />
          <Indicador titulo="En preparación" valor={contar(datos.estados.por_estado, "EN_PREPARACION")} />
        </div>

        <h3 className="h5 mb-3">Hoy</h3>
        <div className="row g-3 mb-4">
          <Indicador titulo="Productos en stock crítico" valor={datos.criticos.length} />
          <Indicador titulo="Usuarios activos" valor={activos.length} />
          <Indicador titulo="Clientes" valor={activos.filter((usuario) => usuario.rol === "Cliente").length} />
          <Indicador titulo="Vendedores" valor={activos.filter((usuario) => usuario.rol === "Vendedor").length} />
        </div>
      </>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Panel de administración</h1>
          <p className="text-muted mb-4">Resumen del negocio y accesos a cada sección.</p>

          {contenido}

          <h3 className="h5 mb-3">Secciones</h3>
          <nav aria-label="Secciones del panel" className="row g-3">
            {SECCIONES.map((seccion) => (
              <div className="col-12 col-md-6 col-lg-4" key={seccion.ruta}>
                <Link to={seccion.ruta} className="card h-100 p-3 text-decoration-none shadow-sm">
                  <span className="fw-semibold">{seccion.titulo}</span>
                  <span className="small text-muted">{seccion.texto}</span>
                </Link>
              </div>
            ))}
          </nav>
        </div>
      }
    />
  );
}

export default AdminPanelPage;