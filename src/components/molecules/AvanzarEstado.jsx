import { useState } from "react";
import { textoEstado } from "../../utils/pedidos";

// Botón para avanzar el estado de un pedido. Al despachar un pedido con despacho
// muestra además un campo para el código de seguimiento del envío (opcional).
// -- Props: pedido, siguiente (código del próximo estado), onAvanzar(pedido, siguiente, codigoSeguimiento)
function AvanzarEstado(props) {
  const [codigo, setCodigo] = useState("");
  const pideSeguimiento = props.siguiente === "DESPACHADO" && props.pedido.metodo === "despacho";

  return (
    <div className="d-flex gap-2">
      {pideSeguimiento ? (
        <input
          type="text"
          className="form-control form-control-sm"
          style={{ maxWidth: "10rem" }}
          placeholder="N° de seguimiento"
          aria-label={"Código de seguimiento del pedido " + props.pedido.id}
          autoComplete="off"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />
      ) : null}
      <button
        type="button"
        className="btn btn-sm btn-primary text-nowrap"
        aria-label={"Marcar pedido " + props.pedido.id + " como " + textoEstado(props.siguiente)}
        onClick={() => props.onAvanzar(props.pedido, props.siguiente, codigo)}
      >
        Marcar {textoEstado(props.siguiente)}
      </button>
    </div>
  );
}

export default AvanzarEstado;