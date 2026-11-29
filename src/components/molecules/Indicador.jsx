// Tarjeta con un número destacado (ej: "Monto vendido  $1.450.870")
function Indicador(props) {
  return (
    <div className="col-6 col-lg-3">
      <div className="card shadow-sm h-100 text-center p-3">
        <div className="small text-muted">{props.titulo}</div>
        <div className="fs-4 fw-bold">{props.valor}</div>
      </div>
    </div>
  );
}

export default Indicador;