import { Link, useParams } from "react-router-dom";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import { buscarEntrada, formatearFecha } from "../utils/blog";

// Detalle de una entrada del blog (el slug viene en la URL)
function BlogPostPage() {
  const { slug } = useParams();
  const entrada = buscarEntrada(slug);

  let contenido;
  if (!entrada) {
    contenido = (
      <div className="alert alert-warning" role="alert">
        No encontramos esa entrada del blog.
      </div>
    );
  } else {
    contenido = (
      <article>
        <header className="mb-3">
          <h1 className="h2">{entrada.titulo}</h1>
          <p className="text-muted">
            <time dateTime={entrada.fecha}>{formatearFecha(entrada.fecha)}</time> · {entrada.autor}
          </p>
        </header>
        <img src={entrada.imagen} alt="" className="img-fluid rounded mb-4" style={{ maxHeight: "22rem", width: "100%", objectFit: "cover" }} />
        {entrada.contenido.map((parrafo, indice) => (
          <p key={indice}>{parrafo}</p>
        ))}
      </article>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4" style={{ maxWidth: "46rem" }}>
          {contenido}
          <Link to="/blog" className="btn btn-outline-secondary mt-3">Volver al blog</Link>
        </div>
      }
    />
  );
}

export default BlogPostPage;