import blog from "../data/blog";

// Entradas de la más nueva a la más antigua
export function entradasOrdenadas() {
  return [...blog].sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Busca una entrada por el slug de la URL (undefined si no existe)
export function buscarEntrada(slug) {
  return blog.find((entrada) => entrada.slug === slug);
}

// "2026-11-20" -> "20 de noviembre de 2026" (mediodía para que la zona horaria no cambie el día)
export function formatearFecha(fecha) {
  return new Date(fecha + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}