import { useEffect, useState } from "react";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import ContactForm from "../components/organisms/ContactForm";
import MapaTienda from "../components/organisms/MapaTienda";
import UbicacionesList from "../components/organisms/UbicacionesList";
import { obtenerUbicaciones } from "../services/ubicacionesService";
import { obtenerMensajeError } from "../services/authService";

// Mapa con la tienda física y los puntos de retiro, más el formulario de contacto
function ContactPage() {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerUbicaciones()
      .then((lista) => setUbicaciones(lista))
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }, []);

  return (
    <HomePageTemplate
      content={
        <>
          <div className="container my-4">
            <h1 className="h2 mb-1">Dónde encontrarnos</h1>
            <p className="text-muted mb-4">
              Visítanos en la tienda o retira tu pedido en uno de nuestros puntos de retiro.
            </p>

            {error ? <div className="alert alert-danger" role="alert">{error}</div> : null}

            {cargando ? (
              <p className="text-muted">Cargando mapa...</p>
            ) : (
              <div className="row g-4">
                <div className="col-12 col-lg-8">
                  <MapaTienda ubicaciones={ubicaciones} />
                </div>
                <div className="col-12 col-lg-4">
                  <UbicacionesList ubicaciones={ubicaciones} />
                </div>
              </div>
            )}
          </div>

          <ContactForm />
        </>
      }
    />
  );
}

export default ContactPage;