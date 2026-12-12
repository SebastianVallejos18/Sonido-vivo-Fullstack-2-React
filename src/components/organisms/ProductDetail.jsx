import { useState } from "react";
import { Link } from "react-router-dom";
import Image from "../atoms/Image";
import Title from "../atoms/Title";
import Button from "../atoms/Button";
import { disponibilidad } from "../../utils/productos";

function ProductDetail(props) {
  const [agregado, setAgregado] = useState(false);
  const estadoStock = disponibilidad(props.product.stock);
  const agotado = props.product.stock === 0;

  function handleAgregar() {
    setAgregado(true);
    if (props.onAdd) {
      props.onAdd();
    }
  }

  return (
    <section className="container my-4">
      <Link to="/catalogo" className="d-inline-block mb-3">
        Volver al catálogo
      </Link>

      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-6">
          <Image
            src={props.product.imagen}
            alt={props.product.nombre}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-12 col-md-6">
          <p className="text-muted mb-1">{props.product.categoria}</p>
          <Title level="h1" className="h2 mb-1" text={props.product.nombre} />
          {props.product.marca ? (
            <p className="text-muted mb-3">
              {props.product.marca} · Modelo {props.product.modelo} · Código {props.product.codigo}
            </p>
          ) : null}
          <p className="h3 mb-1">{props.product.precio}</p>

          {props.product.precioOriginal ? (
            <p className="mb-3">
              <s className="text-muted">{props.product.precioOriginal}</s>{" "}
              <span className="badge bg-danger">-{props.product.descuento}%</span>
            </p>
          ) : null}

          {estadoStock ? (
            <p className="mb-3">
              <span className={"badge fs-6 " + estadoStock.clase}>{estadoStock.texto}</span>
            </p>
          ) : null}

          <p className="mb-4">{props.product.descripcion}</p>

          <Button
            variant="primary"
            text={agotado ? "Agotado" : "Agregar al carrito"}
            onClick={handleAgregar}
            disabled={agotado}
          />
          {agregado ? (
            <p className="text-success mt-2 mb-0">¡Producto agregado!</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;