// Historial de un pedido: cada cambio de estado con fecha, quién lo hizo y detalle
// -- Props: historial (lista que arma pedidosService)
function OrderHistory(props) {
  if (!props.historial || props.historial.length === 0) {
    return null;
  }

  return (
    <section className="mb-3">
      <h3 className="h5">Historial del pedido</h3>
      <ol className="list-group list-group-numbered">
        {props.historial.map((cambio, indice) => (
          <li key={indice} className="list-group-item">
            <span className="fw-semibold">{cambio.estado}</span>
            <span className="text-muted"> · {new Date(cambio.fecha).toLocaleString("es-CL")} · {cambio.usuario}</span>
            {cambio.detalle ? <div className="small">{cambio.detalle}</div> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default OrderHistory;