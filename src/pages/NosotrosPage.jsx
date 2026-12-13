import { Link } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";

// Qué hace el negocio y cómo trabaja
const SERVICIOS = [
  { titulo: "Instrumentos y equipos", texto: "Guitarras, bajos, baterías, teclados, amplificación y audio para estudio." },
  { titulo: "Retiro o despacho", texto: "Compra en línea y retira en la tienda o en un punto de retiro, o recibe tu pedido en casa." },
  { titulo: "Asesoría", texto: "Te ayudamos a elegir según tu nivel, tu estilo y tu presupuesto." },
];

// Información del negocio
function NosotrosPage() {
  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <section className="mb-5" aria-labelledby="titulo-nosotros">
            <h1 id="titulo-nosotros" className="h2">Nosotros</h1>
            <p className="lead">
              Sonido Vivo es una tienda de instrumentos musicales de Viña del Mar, hecha por músicos para músicos.
            </p>
            <p>
              Vendemos instrumentos, equipos y accesorios para quienes recién empiezan y para quienes tocan hace años.
              Además de la tienda física, puedes comprar en línea: revisa el stock disponible, paga con Mercado Pago y
              sigue el estado de tu pedido hasta que llegue a tus manos.
            </p>
          </section>

          <section className="row g-4 mb-5">
            <div className="col-12 col-md-6">
              <h2 className="h4">Misión</h2>
              <p>Acercar la música a más personas con instrumentos de calidad, precios claros y una atención cercana.</p>
            </div>
            <div className="col-12 col-md-6">
              <h2 className="h4">Visión</h2>
              <p>Ser la tienda de referencia para los músicos de la Región de Valparaíso, en la tienda y en línea.</p>
            </div>
          </section>

          <section className="mb-4" aria-labelledby="titulo-servicios">
            <h2 id="titulo-servicios" className="h4 mb-3">Qué ofrecemos</h2>
            <div className="row g-3">
              {SERVICIOS.map((servicio) => (
                <div className="col-12 col-md-4" key={servicio.titulo}>
                  <div className="card h-100 p-3 shadow-sm">
                    <h3 className="h6">{servicio.titulo}</h3>
                    <p className="small mb-0">{servicio.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p>
            ¿Quieres visitarnos? En <Link to="/contact">Contacto</Link> está el mapa con la tienda y los puntos de retiro.
            Y en el <Link to="/blog">blog</Link> compartimos consejos para cuidar y elegir tu instrumento.
          </p>
        </div>
      }
    />
  );
}

export default NosotrosPage;