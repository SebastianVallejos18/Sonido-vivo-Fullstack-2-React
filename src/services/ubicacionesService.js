import { api } from "./api";

// DTO de entrada: el formulario -> lo que espera la API (coordenadas como números)
function ubicacionHaciaApi(datos) {
  return {
    nombre: datos.nombre.trim(),
    direccion: datos.direccion.trim(),
    horario: datos.horario.trim(),
    latitud: Number(datos.latitud),
    longitud: Number(datos.longitud),
  };
}

// Tienda física primero, después los puntos de retiro
export async function obtenerUbicaciones() {
  const respuesta = await api.get("/ubicaciones");
  return respuesta.data;
}

// Desde la aplicación solo se agregan puntos de retiro (la tienda ya existe y es una sola)
export async function crearUbicacion(datos) {
  const respuesta = await api.post("/ubicaciones", { ...ubicacionHaciaApi(datos), tipo: "RETIRO" });
  return respuesta.data;
}

export async function actualizarUbicacion(id, datos) {
  const respuesta = await api.put("/ubicaciones/" + id, ubicacionHaciaApi(datos));
  return respuesta.data;
}

// Borrado lógico: el punto deja de verse en el mapa (la tienda no se puede desactivar)
export async function desactivarUbicacion(id) {
  await api.delete("/ubicaciones/" + id);
}