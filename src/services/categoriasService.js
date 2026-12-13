import { api } from "./api";

// CRUD de categorías. El personal ve también las desactivadas (todas=true).
export async function obtenerCategoriasAdmin() {
  const respuesta = await api.get("/categorias", { params: { todas: true } });
  return respuesta.data;
}

export async function crearCategoria(titulo) {
  const respuesta = await api.post("/categorias", { titulo: titulo.trim() });
  return respuesta.data;
}

export async function actualizarCategoria(id, titulo) {
  const respuesta = await api.put("/categorias/" + id, { titulo: titulo.trim() });
  return respuesta.data;
}

// Borrado lógico (solo ADMIN). La API responde 409 si aún tiene productos activos.
export async function desactivarCategoria(id) {
  const respuesta = await api.delete("/categorias/" + id);
  return respuesta.data;
}

export async function activarCategoria(id) {
  const respuesta = await api.patch("/categorias/" + id + "/activar");
  return respuesta.data;
}