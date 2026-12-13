import { useState } from "react";
import { Form } from "react-bootstrap";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import imagenes from "../../data/imagenes";
import { validarProducto } from "../../utils/validaciones";

function ProductForm(props) {
  const editando = Boolean(props.producto);

  const [formData, setFormData] = useState(
    editando
      ? {
          codigo: props.producto.codigo,
          nombre: props.producto.nombre,
          marca: props.producto.marca,
          modelo: props.producto.modelo,
          descripcion: props.producto.descripcion,
          precio: String(props.producto.precio),
          stock: String(props.producto.stock),
          stockMinimo: String(props.producto.stockMinimo),
          descuento: String(props.producto.descuento),
          categoria: props.producto.categoria,
          imagen: props.producto.imagen,
        }
      : {
          codigo: "", nombre: "", marca: "", modelo: "", descripcion: "", precio: "", stock: "",
          stockMinimo: "3", descuento: "0", categoria: "", imagen: imagenes[0],
        }
  );

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nuevosErrores = validarProducto(formData, props.categorias);
    setErrors(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      props.onSubmit(formData);
    }
  }

  return (
    <div className="card shadow-sm p-4">
      <h2 className="h4 mb-3">{editando ? "Editar producto" : "Nuevo producto"}</h2>

      <Form onSubmit={handleSubmit} noValidate>
        <FormField
          id="nombre"
          label="Nombre"
          placeholder="Ej: Ukelele Soprano"
          value={formData.nombre}
          onChange={handleChange}
          autoComplete="off"
          error={errors.nombre}
        />

        <div className="row">
          <div className="col-12 col-md-4">
            <FormField
              id="codigo"
              label="Código"
              placeholder="Ej: GA001"
              value={formData.codigo}
              onChange={handleChange}
              autoComplete="off"
              error={errors.codigo}
            />
          </div>
          <div className="col-6 col-md-4">
            <FormField
              id="marca"
              label="Marca"
              placeholder="Ej: Yamaha"
              value={formData.marca}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>
          <div className="col-6 col-md-4">
            <FormField
              id="modelo"
              label="Modelo"
              placeholder="Ej: F310"
              value={formData.modelo}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>
        </div>

        <FormField
          id="descripcion"
          label="Descripción"
          type="textarea"
          placeholder="Materiales, características..."
          value={formData.descripcion}
          onChange={handleChange}
        />

        <FormField
          id="categoria"
          label="Categoría"
          type="select"
          placeholder="Selecciona una categoría"
          options={props.categorias}
          value={formData.categoria}
          onChange={handleChange}
          error={errors.categoria}
        />

        <div className="row">
          <div className="col-6">
            <FormField
              id="precio"
              label="Precio ($)"
              type="number"
              placeholder="Ej: 49990"
              value={formData.precio}
              onChange={handleChange}
              error={errors.precio}
            />
          </div>
          <div className="col-6">
            <FormField
              id="stock"
              label="Stock"
              type="number"
              placeholder="Ej: 10"
              value={formData.stock}
              onChange={handleChange}
              error={errors.stock}
            />
          </div>
        </div>

        <FormField
          id="stockMinimo"
          label="Stock mínimo (alerta de stock crítico)"
          type="number"
          placeholder="Ej: 3"
          value={formData.stockMinimo}
          onChange={handleChange}
          error={errors.stockMinimo}
        />

        <FormField
          id="descuento"
          label="Descuento (%)"
          type="number"
          placeholder="0 a 90"
          value={formData.descuento}
          onChange={handleChange}
          error={errors.descuento}
        />

        <FormField
          id="imagen"
          label="Imagen"
          type="select"
          placeholder="Selecciona una imagen"
          options={imagenes}
          value={formData.imagen}
          onChange={handleChange}
        />

        <div className="d-grid gap-2">
          <Button
            type="submit"
            variant="primary"
            text={editando ? "Guardar cambios" : "Crear producto"}
          />
          {editando ? (
            <Button variant="outline-secondary" text="Cancelar" onClick={props.onCancel} />
          ) : null}
        </div>
      </Form>
    </div>
  );
}

export default ProductForm;