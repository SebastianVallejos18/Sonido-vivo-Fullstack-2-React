import { formatearPrecio } from "../../utils/precios";
import { textoPeriodo, porcentaje } from "../../utils/reportes";
import Indicador from "../molecules/Indicador";

// props.resumen: respuesta de GET /pedidos/resumen
function ResumenVentas(props) {
  const resumen = props.resumen;
  const maximo = Math.max(0, ...resumen.por_periodo.map((fila) => fila.monto));

  if (resumen.totales.pedidos === 0) {
    return <p className="text-muted">No hay ventas en el período seleccionado.</p>;
  }

  return (
    <>
      <div className="row g-3 mb-4">
        <Indicador titulo="Pedidos" valor={resumen.totales.pedidos} />
        <Indicador titulo="Unidades vendidas" valor={resumen.totales.unidades} />
        <Indicador titulo="Monto vendido" valor={formatearPrecio(resumen.totales.monto)} />
        <Indicador titulo="Ticket promedio" valor={formatearPrecio(resumen.totales.ticket_promedio)} />
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <h3 className="h5 mb-3">Ventas {resumen.agrupar === "mes" ? "por mes" : "por día"}</h3>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th scope="col">Período</th>
                  <th scope="col">Pedidos</th>
                  <th scope="col">Monto</th>
                  <th scope="col" className="w-25"></th>
                </tr>
              </thead>
              <tbody>
                {resumen.por_periodo.map((fila) => (
                  <tr key={fila.periodo}>
                    <td>{textoPeriodo(fila.periodo)}</td>
                    <td>{fila.pedidos}</td>
                    <td>{formatearPrecio(fila.monto)}</td>
                    <td>
                      <div className="progress" role="presentation">
                        <div className="progress-bar" style={{ width: porcentaje(fila.monto, maximo) + "%" }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <h3 className="h5 mb-3">Productos más vendidos</h3>
          <ol className="list-group list-group-numbered">
            {resumen.mas_vendidos.map((producto) => (
              <li key={producto.producto_id} className="list-group-item d-flex justify-content-between align-items-start">
                <div className="ms-2 me-auto">
                  <div className="fw-semibold">{producto.nombre}</div>
                  <small className="text-muted">{formatearPrecio(producto.monto)}</small>
                </div>
                <span className="badge bg-primary rounded-pill">{producto.unidades} u.</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

export default ResumenVentas;