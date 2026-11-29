import { textoTipo } from "../../utils/ubicaciones";

// La tienda física no tiene botón Desactivar: siempre debe aparecer en el mapa
function UbicacionTable(props) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Tipo</th>
            <th scope="col">Dirección</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {props.ubicaciones.map((ubicacion) => (
            <tr key={ubicacion.id}>
              <td>{ubicacion.nombre}</td>
              <td>{textoTipo(ubicacion.tipo)}</td>
              <td>{ubicacion.direccion}</td>
              <td>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    aria-label={"Editar " + ubicacion.nombre}
                    onClick={() => props.onEdit(ubicacion)}
                  >
                    Editar
                  </button>
                  {ubicacion.tipo === "RETIRO" ? (
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      aria-label={"Desactivar " + ubicacion.nombre}
                      onClick={() => props.onDelete(ubicacion)}
                    >
                      Desactivar
                    </button>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UbicacionTable;