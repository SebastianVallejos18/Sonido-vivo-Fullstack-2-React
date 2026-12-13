import { formatearPrecio } from "../../utils/precios";
import { porcentaje } from "../../utils/reportes";

// Color de la barra según el estado (entrega y pago)
const COLOR = {
  EN_PREPARACION: "bg-warning",
  DESPACHADO: "bg-info",
  ENTREGADO: "bg-success",
  ANULADO: "bg-secondary",
  PENDIENTE: "bg-warning",
  APROBADO: "bg-success",
  RECHAZADO: "bg-danger",
};

// Una tabla: estado, cantidad de pedidos (con barra proporcional al total) y monto
function TablaEstados(props) {
  return (
    <div className="col-12 col-lg-6">
      <h3 className="h5 mb-3">{props.titulo}</h3>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th scope="col">Estado</th>
              <th scope="col">Pedidos</th>
              <th scope="col">Monto</th>
              <th scope="col" className="w-25"></th>
            </tr>
          </thead>
          <tbody>
            {props.filas.map((fila) => (
              <tr key={fila.estado}>
                <td>{fila.texto}</td>
                <td>{fila.pedidos}</td>
                <td>{formatearPrecio(fila.monto)}</td>
                <td>
                  <div className="progress" role="presentation">
                    <div
                      className={"progress-bar " + COLOR[fila.estado]}
                      style={{ width: porcentaje(fila.pedidos, props.total) + "%" }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// props.resumen: respuesta de GET /pedidos/estados (con el texto de cada estado)
function ResumenEstados(props) {
  if (props.resumen.total_pedidos === 0) {
    return <p className="text-muted">No hay pedidos en el período seleccionado.</p>;
  }

  return (
    <div className="row g-4">
      <TablaEstados titulo="Por estado de entrega" filas={props.resumen.por_estado} total={props.resumen.total_pedidos} />
      <TablaEstados titulo="Por estado de pago" filas={props.resumen.por_pago} total={props.resumen.total_pedidos} />
    </div>
  );
}

export default ResumenEstados;