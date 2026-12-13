import { useState } from "react";
import { Form } from "react-bootstrap";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";

// Crear o renombrar una categoría. El slug (para la URL del catálogo) lo genera la API.
// -- Props: categoria (al editar), onSubmit(titulo), onCancel
function CategoryForm(props) {
  const editando = Boolean(props.categoria);
  const [titulo, setTitulo] = useState(editando ? props.categoria.titulo : "");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (titulo.trim().length < 3) {
      setError("El nombre debe tener al menos 3 caracteres.");
      return;
    }
    setError("");
    props.onSubmit(titulo);
  }

  return (
    <Form noValidate onSubmit={handleSubmit} className="card p-3 shadow-sm">
      <h3 className="h5">{editando ? "Renombrar categoría" : "Nueva categoría"}</h3>
      <FormField
        id="titulo"
        label="Nombre de la categoría"
        placeholder="Ej: Ukeleles"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        autoComplete="off"
        error={error}
      />
      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" text={editando ? "Guardar cambios" : "Crear categoría"} />
        {editando ? <Button variant="outline-secondary" text="Cancelar" onClick={props.onCancel} /> : null}
      </div>
    </Form>
  );
}

export default CategoryForm;