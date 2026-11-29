import { useState } from "react";
import { Form } from "react-bootstrap";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { validarUbicacion } from "../../utils/validaciones";

// props.ubicacion: si viene, edita; si no, crea un punto de retiro
// props.latitud / props.longitud: vienen del clic en el mapa (los maneja la página)
// props.onSubmit / props.onCancel
function UbicacionForm(props) {
  const editando = Boolean(props.ubicacion);

  const [formData, setFormData] = useState(
    editando
      ? {
          nombre: props.ubicacion.nombre,
          direccion: props.ubicacion.direccion,
          horario: props.ubicacion.horario || "",
        }
      : { nombre: "", direccion: "", horario: "" }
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

    const datos = { ...formData, latitud: props.latitud, longitud: props.longitud };
    const nuevosErrores = validarUbicacion(datos);
    setErrors(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      props.onSubmit(datos);
    }
  }

  const tieneMarcador = typeof props.latitud === "number";

  return (
    <div className="card shadow-sm p-4">
      <h2 className="h4 mb-3">{editando ? "Editar ubicación" : "Nuevo punto de retiro"}</h2>

      <Form onSubmit={handleSubmit} noValidate>
        <FormField
          id="nombre"
          label="Nombre"
          placeholder="Ej: Punto de retiro Quilpué"
          value={formData.nombre}
          onChange={handleChange}
          autoComplete="off"
          error={errors.nombre}
        />

        <FormField
          id="direccion"
          label="Dirección"
          placeholder="Ej: Av. Los Carrera 800, Quilpué"
          value={formData.direccion}
          onChange={handleChange}
          autoComplete="off"
          error={errors.direccion}
        />

        <FormField
          id="horario"
          label="Horario"
          placeholder="Ej: Lun a Vie 10:00 - 18:00"
          value={formData.horario}
          onChange={handleChange}
          autoComplete="off"
          error={errors.horario}
        />

        <p className={tieneMarcador ? "small mb-1" : "small mb-1 text-muted"} data-testid="coordenadas">
          {tieneMarcador
            ? "Marcador: " + props.latitud + ", " + props.longitud
            : "Sin marcador todavía."}
        </p>
        <p className="small text-muted">Haz clic en el mapa para ubicar o mover el marcador.</p>
        {errors.coordenadas ? (
          <div className="invalid-feedback d-block mb-3">{errors.coordenadas}</div>
        ) : null}

        <div className="d-grid gap-2">
          <Button
            type="submit"
            variant="primary"
            text={editando ? "Guardar cambios" : "Agregar punto de retiro"}
          />
          {editando ? (
            <Button variant="outline-secondary" text="Cancelar" onClick={props.onCancel} />
          ) : null}
        </div>
      </Form>
    </div>
  );
}

export default UbicacionForm;