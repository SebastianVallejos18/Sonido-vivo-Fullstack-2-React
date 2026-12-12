import { useEffect, useState } from "react";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import MapaTienda from "../components/organisms/MapaTienda";
import UbicacionForm from "../components/organisms/UbicacionForm";
import UbicacionTable from "../components/organisms/UbicacionTable";
import {
  obtenerUbicaciones,
  crearUbicacion,
  actualizarUbicacion,
  desactivarUbicacion,
} from "../services/ubicacionesService";
import { obtenerMensajeError } from "../services/authService";
import { redondearCoordenada } from "../utils/ubicaciones";

// Solo ADMIN: mueve la tienda en el mapa y administra los puntos de retiro
function UbicacionesAdminPage() {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editando, setEditando] = useState(null);
  const [coordenadas, setCoordenadas] = useState(null);
  const [versionFormulario, setVersionFormulario] = useState(0);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    obtenerUbicaciones()
      .then((lista) => setUbicaciones(lista))
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }, []);

  async function recargar() {
    setUbicaciones(await obtenerUbicaciones());
  }

  function limpiarFormulario() {
    setEditando(null);
    setCoordenadas(null);
    setVersionFormulario(versionFormulario + 1);
  }

  // El clic en el mapa define dónde va el marcador del formulario
  function handleClickMapa(latitud, longitud) {
    setCoordenadas({ latitud: redondearCoordenada(latitud), longitud: redondearCoordenada(longitud) });
  }

  async function handleSubmit(datos) {
    try {
      if (editando) {
        await actualizarUbicacion(editando.id, datos);
        setAviso("Ubicación actualizada: el mapa de Contacto ya muestra el cambio.");
      } else {
        await crearUbicacion(datos);
        setAviso("Punto de retiro agregado al mapa.");
      }
      await recargar();
      limpiarFormulario();
      setError("");
    } catch (e) {
      setError(obtenerMensajeError(e));
      setAviso("");
    }
  }

  function handleEdit(ubicacion) {
    setEditando(ubicacion);
    setCoordenadas({ latitud: ubicacion.latitud, longitud: ubicacion.longitud });
    setError("");
    setAviso("");
  }

  async function handleDelete(ubicacion) {
    try {
      await desactivarUbicacion(ubicacion.id);
      await recargar();
      setAviso("Punto de retiro desactivado: ya no aparece en el mapa.");
      setError("");
    } catch (e) {
      setError(obtenerMensajeError(e));
      setAviso("");
    }
  }

  const claveFormulario = (editando ? editando.id : "nuevo") + "-" + versionFormulario;

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Ubicaciones</h1>
          <p className="text-muted mb-4">
            Cambia la dirección de la tienda y administra los puntos de retiro que ven los clientes.
          </p>

          {error ? <div className="alert alert-danger" role="alert">{error}</div> : null}
          {aviso ? <div className="alert alert-success" role="status">{aviso}</div> : null}

          {cargando ? (
            <p className="text-muted">Cargando ubicaciones...</p>
          ) : (
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <UbicacionForm
                  key={claveFormulario}
                  ubicacion={editando}
                  latitud={coordenadas ? coordenadas.latitud : undefined}
                  longitud={coordenadas ? coordenadas.longitud : undefined}
                  onSubmit={handleSubmit}
                  onCancel={limpiarFormulario}
                />
              </div>

              <div className="col-12 col-lg-8">
                <MapaTienda ubicaciones={ubicaciones} seleccion={coordenadas} onClickMapa={handleClickMapa} />
                <h2 className="h4 mt-4 mb-3">Ubicaciones ({ubicaciones.length})</h2>
                <UbicacionTable ubicaciones={ubicaciones} onEdit={handleEdit} onDelete={handleDelete} />
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

export default UbicacionesAdminPage;