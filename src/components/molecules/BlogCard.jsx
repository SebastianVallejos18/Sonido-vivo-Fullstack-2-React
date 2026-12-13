import { Link } from "react-router-dom";
import { formatearFecha } from "../../utils/blog";

// Tarjeta de una entrada del blog en el listado
// -- Props: entrada (titulo, slug, fecha, imagen, resumen)
function BlogCard(props) {
  return (
    <article className="card h-100 shadow-sm">
      <img src={props.entrada.imagen} alt="" className="card-img-top" style={{ height: "12rem", objectFit: "cover" }} />
      <div className="card-body d-flex flex-column">
        <h2 className="h5 card-title">{props.entrada.titulo}</h2>
        <p className="small text-muted mb-2">
          <time dateTime={props.entrada.fecha}>{formatearFecha(props.entrada.fecha)}</time>
        </p>
        <p className="card-text">{props.entrada.resumen}</p>
        <Link
          to={"/blog/" + props.entrada.slug}
          className="btn btn-outline-primary mt-auto align-self-start"
          aria-label={"Leer más: " + props.entrada.titulo}
        >
          Leer más
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;