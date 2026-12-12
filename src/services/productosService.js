import { api } from "./api";
import { agruparPorCategoria } from "../utils/productos";

// Catálogo agrupado por categoría, con la misma forma que usaban las páginas
export async function obtenerCatalogo() {
  const respuesta = await api.get("/productos");
  return agruparPorCategoria(respuesta.data);
}

function productoDesdeApi(producto) {
  return {
    id: producto.id,
    codigo: producto.codigo || "",
    nombre: producto.nombre,
    marca: producto.marca || "",
    modelo: producto.modelo || "",
    descripcion: producto.descripcion || "",
    precio: producto.precio,
    stock: producto.stock,
    stockMinimo: producto.stock_minimo,
    imagen: producto.imagen,
    descuento: producto.descuento,
    categoria: producto.categoria, 
  };
}


function productoHaciaApi(datos, categorias) {
  const categoria = categorias.find((elemento) => elemento.titulo === datos.categoria);
  return {
    codigo: datos.codigo.trim(),
    nombre: datos.nombre.trim(),
    marca: datos.marca.trim(),
    modelo: datos.modelo.trim(),
    descripcion: datos.descripcion.trim(),
    precio: Number(datos.precio),
    stock: Number(datos.stock),
    stock_minimo: Number(datos.stockMinimo),
    descuento: Number(datos.descuento),
    imagen: datos.imagen,
    categoria_id: categoria.id,
  };
}

export async function obtenerProductos() {
  const respuesta = await api.get("/productos");
  return respuesta.data.map(productoDesdeApi);
}

// Stock crítico (VENDEDOR y ADMIN): el backend calcula stock <= stock mínimo
export async function obtenerStockCritico() {
  const respuesta = await api.get("/productos/criticos");
  return respuesta.data.map(productoDesdeApi);
}

export async function obtenerCategorias() {
  const respuesta = await api.get("/productos/categorias");
  return respuesta.data;
}

export async function crearProducto(datos, categorias) {
  const respuesta = await api.post("/productos", productoHaciaApi(datos, categorias));
  return productoDesdeApi(respuesta.data);
}

export async function actualizarProducto(id, datos, categorias) {
  const respuesta = await api.put("/productos/" + id, productoHaciaApi(datos, categorias));
  return productoDesdeApi(respuesta.data);
}

// Borrado lógico: el producto deja de verse en el catálogo (solo ADMIN)
export async function desactivarProducto(id) {
  await api.delete("/productos/" + id);
}