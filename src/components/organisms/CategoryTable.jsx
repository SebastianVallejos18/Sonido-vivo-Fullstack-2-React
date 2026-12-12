// Tabla de categorías del panel. Desactivar y activar solo aparecen para el ADMIN.
// -- Props: categorias, esAdmin, onEdit(categoria), onDesactivar(categoria), onActivar(categoria)
function CategoryTable(props) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <caption>Categorías del catálogo</caption>
        <thead>
          <tr>
            <th scope="col">Categoría</th>
            <th scope="col">Productos</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {props.categorias.map((categoria) => (
            <tr key={categoria.id} className={categoria.activo ? "" : "text-muted"}>
              <td>
                {categoria.titulo}
                <small className="d-block text-muted">/{categoria.slug}</small>
              </td>
              <td>{categoria.productos}</td>
              <td>
                <span className={categoria.activo ? "badge bg-success" : "badge bg-secondary"}>
                  {categoria.activo ? "Activa" : "Inactiva"}
                </span>
              </td>
              <td className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  aria-label={"Renombrar " + categoria.titulo}
                  onClick={() => props.onEdit(categoria)}
                >
                  Editar
                </button>
                {props.esAdmin && categoria.activo ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label={"Desactivar " + categoria.titulo}
                    onClick={() => props.onDesactivar(categoria)}
                  >
                    Desactivar
                  </button>
                ) : null}
                {props.esAdmin && !categoria.activo ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success"
                    aria-label={"Activar " + categoria.titulo}
                    onClick={() => props.onActivar(categoria)}
                  >
                    Activar
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryTable;