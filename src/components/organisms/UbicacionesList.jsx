import { urlComoLlegar, textoTipo } from "../../utils/ubicaciones";

// tienda y puntos de retiro, con su dirección exacta
function UbicacionesList(props) {
  if (props.ubicaciones.length === 0) {
    return <p className="text-muted">No hay ubicaciones registradas.</p>;
  }

  return (
    <ul className="list-group shadow-sm">
      {props.ubicaciones.map((ubicacion) => (
        <li key={ubicacion.id} className="list-group-item">
          <span className={ubicacion.tipo === "TIENDA" ? "badge bg-primary mb-1" : "badge bg-success mb-1"}>
            {textoTipo(ubicacion.tipo)}
          </span>
          <h3 className="h6 mb-1">{ubicacion.nombre}</h3>
          <p className="mb-1">{ubicacion.direccion}</p>
          {ubicacion.horario ? <p className="mb-1 small text-muted">{ubicacion.horario}</p> : null}
          <a
            href={urlComoLlegar(ubicacion)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-primary btn-sm"
            aria-label={"Cómo llegar a " + ubicacion.nombre}
          >
            Cómo llegar
          </a>
        </li>
      ))}
    </ul>
  );
}

export default UbicacionesList;