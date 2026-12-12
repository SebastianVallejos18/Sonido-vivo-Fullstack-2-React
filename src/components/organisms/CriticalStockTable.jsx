// Tabla de stock crítico: productos en su stock mínimo o menos (los calcula el backend)
function CriticalStockTable(props) {
  if (props.productos.length === 0) {
    return <p className="alert alert-success">No hay productos en stock crítico. 🎸</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <caption>Productos con stock igual o menor a su mínimo</caption>
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Producto</th>
            <th scope="col">Categoría</th>
            <th scope="col">Stock</th>
            <th scope="col">Mínimo</th>
            <th scope="col">Reponer</th>
          </tr>
        </thead>
        <tbody>
          {props.productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.codigo || "-"}</td>
              <td>
                {producto.nombre}
                {producto.marca ? (
                  <small className="d-block text-muted">{producto.marca} {producto.modelo}</small>
                ) : null}
              </td>
              <td>{producto.categoria}</td>
              <td>
                <span className={producto.stock === 0 ? "badge bg-danger" : "badge bg-warning text-dark"}>
                  {producto.stock === 0 ? "Agotado" : producto.stock}
                </span>
              </td>
              <td>{producto.stockMinimo}</td>
              {/* Sugerencia: reponer hasta el doble del mínimo */}
              <td>{Math.max(producto.stockMinimo * 2 - producto.stock, 1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CriticalStockTable;