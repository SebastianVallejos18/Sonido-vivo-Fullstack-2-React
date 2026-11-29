const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

// Fecha local en formato AAAA-MM-DD (el que usan los <input type="date">)
export function fechaComoTexto(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return fecha.getFullYear() + "-" + mes + "-" + dia;
}

// Rango por defecto del reporte: los últimos N días, incluido hoy
export function rangoUltimosDias(dias, hoy = new Date()) {
  const inicio = new Date(hoy);
  inicio.setDate(inicio.getDate() - (dias - 1));
  return { desde: fechaComoTexto(inicio), hasta: fechaComoTexto(hoy) };
}

// "2026-11-28" -> "28-11-2026"   |   "2026-11" -> "noviembre 2026"
export function textoPeriodo(periodo) {
  const partes = periodo.split("-");
  if (partes.length === 2) {
    return MESES[Number(partes[1]) - 1] + " " + partes[0];
  }
  return partes[2] + "-" + partes[1] + "-" + partes[0];
}

// Ancho de la barra de cada período, en relación al período con más ventas
export function porcentaje(valor, maximo) {
  return maximo > 0 ? Math.round((valor / maximo) * 100) : 0;
}