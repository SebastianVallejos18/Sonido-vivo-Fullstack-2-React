import { useState } from "react";
import { Form } from "react-bootstrap";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { validarPerfil } from "../../utils/validaciones";

// Formulario del perfil propio. El rol se muestra en la página, pero no se edita aquí.
// -- Props: perfil (datos actuales), onSubmit(datos), guardando
function ProfileForm(props) {
  const [formData, setFormData] = useState({
    nombre: props.perfil.nombre,
    correo: props.perfil.correo,
    telefono: props.perfil.telefono,
    direccion: props.perfil.direccion,
    passwordActual: "",
    passwordNueva: "",
    passwordConfirmar: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nuevosErrores = validarPerfil(formData);
    setErrors(nuevosErrores);
    if (Object.keys(nuevosErrores).length === 0) {
      props.onSubmit(formData);
    }
  }

  return (
    <Form noValidate onSubmit={handleSubmit}>
      <fieldset className="mb-3">
        <legend className="h5">Datos personales</legend>
        <FormField
          id="nombre"
          label="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          autoComplete="name"
          error={errors.nombre}
        />
        <FormField
          id="correo"
          label="Correo electrónico"
          type="email"
          value={formData.correo}
          onChange={handleChange}
          autoComplete="email"
          error={errors.correo}
        />
        <FormField
          id="telefono"
          label="Teléfono (opcional)"
          type="tel"
          placeholder="+56912345678"
          value={formData.telefono}
          onChange={handleChange}
          autoComplete="tel"
          error={errors.telefono}
        />
        <FormField
          id="direccion"
          label="Dirección de despacho (opcional)"
          placeholder="Ej: Av. Libertad 123, Viña del Mar"
          value={formData.direccion}
          onChange={handleChange}
          autoComplete="street-address"
          error={errors.direccion}
        />
      </fieldset>

      <fieldset className="mb-3">
        <legend className="h5">Cambiar contraseña</legend>
        <p className="small text-muted">Déjalo en blanco si no quieres cambiarla.</p>
        <FormField
          id="passwordActual"
          label="Contraseña actual"
          type="password"
          value={formData.passwordActual}
          onChange={handleChange}
          autoComplete="current-password"
          error={errors.passwordActual}
        />
        <FormField
          id="passwordNueva"
          label="Nueva contraseña"
          type="password"
          value={formData.passwordNueva}
          onChange={handleChange}
          autoComplete="new-password"
          error={errors.passwordNueva}
        />
        <FormField
          id="passwordConfirmar"
          label="Repite la nueva contraseña"
          type="password"
          value={formData.passwordConfirmar}
          onChange={handleChange}
          autoComplete="new-password"
          error={errors.passwordConfirmar}
        />
      </fieldset>

      <Button type="submit" variant="primary" text={props.guardando ? "Guardando..." : "Guardar cambios"} disabled={props.guardando} />
    </Form>
  );
}

export default ProfileForm;