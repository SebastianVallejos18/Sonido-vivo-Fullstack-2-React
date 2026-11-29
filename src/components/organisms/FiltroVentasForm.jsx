import { useState } from "react";
import { Form } from "react-bootstrap";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { validarFiltroVentas } from "../../utils/validaciones";

// El select muestra texto; la API recibe "dia" o "mes"
const AGRUPAR_TEXTO = { dia: "Por día", mes: "Por mes" };
const AGRUPAR_API = { "Por día": "dia", "Por mes": "mes" };

function FiltroVentasForm(props) {
  const [formData, setFormData] = useState({
    desde: props.desde,
    hasta: props.hasta,
    agrupar: AGRUPAR_TEXTO[props.agrupar] || "Por día",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nuevosErrores = validarFiltroVentas(formData);
    setErrors(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      props.onSubmit({
        desde: formData.desde,
        hasta: formData.hasta,
        agrupar: AGRUPAR_API[formData.agrupar] || "dia",
      });
    }
  }

  return (
    <Form onSubmit={handleSubmit} noValidate className="card shadow-sm p-3 mb-4">
      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-3">
          <FormField id="desde" label="Desde" type="date" value={formData.desde} onChange={handleChange} error={errors.desde} />
        </div>
        <div className="col-12 col-md-3">
          <FormField id="hasta" label="Hasta" type="date" value={formData.hasta} onChange={handleChange} error={errors.hasta} />
        </div>
        <div className="col-12 col-md-3">
          <FormField
            id="agrupar"
            label="Agrupar"
            type="select"
            placeholder="Agrupar por"
            options={["Por día", "Por mes"]}
            value={formData.agrupar}
            onChange={handleChange}
          />
        </div>
        <div className="col-12 col-md-3 mb-3 d-grid">
          <Button type="submit" variant="primary" text="Ver resumen" />
        </div>
      </div>
    </Form>
  );
}

export default FiltroVentasForm;