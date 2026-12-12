import { formatearPrecio } from "../../utils/precios";
import { desgloseIva, numeroComprobante } from "../../utils/comprobante";

// Comprobante de compra de un pedido, pensado también para imprimir o guardar en PDF.
// -- Props: pedido (como lo arma pedidosService)
function Receipt(props) {
  const pedido = props.pedido;
  const { neto, iva } = desgloseIva(pedido.total);

  return (
    <article className="card shadow-sm" aria-labelledby="titulo-comprobante">
      <div className="card-body p-4">
        <header className="d-flex justify-content-between flex-wrap gap-2 border-bottom pb-3 mb-3">
          <div>
            <p className="h4 fw-bold mb-0">Sonido Vivo</p>
            <p className="small text-muted mb-0">Tienda de instrumentos musicales · Viña del Mar, Chile</p>
          </div>
          <div className="text-end">
            <h2 id="titulo-comprobante" className="h5 mb-0">Comprobante de compra</h2>
            <p className="mb-0">N° {numeroComprobante(pedido.id)}</p>
            <p className="small text-muted mb-0">{new Date(pedido.fecha).toLocaleString("es-CL")}</p>
          </div>
        </header>

        <section className="row mb-3">
          <div className="col-12 col-md-6">
            <h3 className="h6 text-uppercase text-muted">Cliente</h3>
            <p className="mb-0">{pedido.cliente}</p>
            <p className="mb-0">{pedido.correo}</p>
            <p className="mb-0">{pedido.telefono}</p>
          </div>
          <div className="col-12 col-md-6">
            <h3 className="h6 text-uppercase text-muted">Entrega</h3>
            {pedido.metodo === "despacho" ? (
              <p className="mb-0">Despacho a: {pedido.direccion}</p>
            ) : (
              <p className="mb-0">Retiro en: {pedido.retiro ? pedido.retiro.nombre : "tienda"}</p>
            )}
            <p className="mb-0">Estado: {pedido.estado}</p>
            <p className="mb-0">Pago: {pedido.pago}</p>
            {pedido.codigoSeguimiento ? <p className="mb-0">Seguimiento: {pedido.codigoSeguimiento}</p> : null}
          </div>
        </section>

        <div className="table-responsive">
          <table className="table align-middle">
            <caption className="visually-hidden">Productos del pedido</caption>
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col" className="text-end">Cantidad</th>
                <th scope="col" className="text-end">Precio unitario</th>
                <th scope="col" className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {pedido.items.map((item) => (
                <tr key={item.producto_id}>
                  <td>{item.nombre}</td>
                  <td className="text-end">{item.cantidad}</td>
                  <td className="text-end">{formatearPrecio(item.precio_unitario)}</td>
                  <td className="text-end">{formatearPrecio(item.precio_unitario * item.cantidad)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan="3" className="text-end fw-normal">Neto</th>
                <td className="text-end">{formatearPrecio(neto)}</td>
              </tr>
              <tr>
                <th scope="row" colSpan="3" className="text-end fw-normal">IVA (19%)</th>
                <td className="text-end">{formatearPrecio(iva)}</td>
              </tr>
              <tr>
                <th scope="row" colSpan="3" className="text-end">Total</th>
                <td className="text-end fw-bold">{formatearPrecio(pedido.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="small text-muted mb-0">
          Documento no tributario. Los precios incluyen IVA.
        </p>
      </div>
    </article>
  );
}

export default Receipt;