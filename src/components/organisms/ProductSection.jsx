import ProductCard from "../molecules/ProductCard";
import { crearSlug } from "../../utils/productos";

function ProductSection(props) {
  function handleAdd(producto) {
    if (props.onAdd) {
      props.onAdd(producto);
    }
  }

  // nivel: "h1" cuando la sección es el título de la página (Ofertas); por defecto h2
  const Titulo = props.nivel || "h2";

  return (
    <section id={props.id} className="mb-5">
      <Titulo className="h2 mb-4">{props.titulo}</Titulo>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {props.productos.map((producto) => (
          <div className="col" key={producto.nombre}>
            <ProductCard
              image={producto.imagen}
              alt={producto.nombre}
              text={producto.nombre}
              price={producto.precio}
              oldPrice={producto.precioOriginal}
              discount={producto.descuento}
              description={producto.descripcion}
              stock={producto.stock}              
              detailTo={"/producto/" + crearSlug(producto.nombre)}
              showButton={true}
              onAdd={() => handleAdd(producto)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;