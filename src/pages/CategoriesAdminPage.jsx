import { useEffect, useState } from "react";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import CategoryForm from "../components/organisms/CategoryForm";
import CategoryTable from "../components/organisms/CategoryTable";
import {
  obtenerCategoriasAdmin,
  crearCategoria,
  actualizarCategoria,
  desactivarCategoria,
  activarCategoria,
} from "../services/categoriasService";
import { obtenerMensajeError, obtenerSesion, tieneRol } from "../services/authService";

// Gestión de categorías: ADMIN y VENDEDOR crean y renombran; solo ADMIN desactiva o activa.
// Los productos se asocian a una categoría desde Inventario.
function CategoriesAdminPage() {
  const [categorias, setCategorias] = useState([]);
  const [editando, setEditando] = useState(null);
  const [versionFormulario, setVersionFormulario] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const esAdmin = tieneRol(obtenerSesion(), "ADMIN");

  useEffect(() => {
    obtenerCategoriasAdmin()
      .then((lista) => setCategorias(lista))
      .catch((e) => setError(obtenerMensajeError(e)))
      .finally(() => setCargando(false));
  }, []);

  // Ejecuta una acción, recarga la lista y muestra el aviso o el error de la API
  async function ejecutar(accion, mensaje) {
    try {
      await accion();
      setCategorias(await obtenerCategoriasAdmin());
      setAviso(mensaje);
      setError("");
      return true;
    } catch (e) {
      setError(obtenerMensajeError(e));
      setAviso("");
      return false;
    }
  }

  async function handleSubmit(titulo) {
    const ok = editando
      ? await ejecutar(() => actualizarCategoria(editando.id, titulo), "Categoría actualizada.")
      : await ejecutar(() => crearCategoria(titulo), "Categoría creada.");
    if (ok) {
      setEditando(null);
      setVersionFormulario(versionFormulario + 1);
    }
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4">
          <h1 className="h2 mb-1">Categorías</h1>
          <p className="text-muted mb-4">
            Organizan el catálogo y su filtro. Para cambiar la categoría de un producto, edítalo en Inventario.
          </p>

          {error ? <div className="alert alert-danger" role="alert">{error}</div> : null}
          {aviso ? <div className="alert alert-success" role="status">{aviso}</div> : null}

          {cargando ? (
            <p className="text-muted">Cargando categorías...</p>
          ) : (
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <CategoryForm
                  key={(editando ? editando.id : "nueva") + "-" + versionFormulario}
                  categoria={editando}
                  onSubmit={handleSubmit}
                  onCancel={() => setEditando(null)}
                />
              </div>
              <div className="col-12 col-lg-8">
                <CategoryTable
                  categorias={categorias}
                  esAdmin={esAdmin}
                  onEdit={(categoria) => setEditando(categoria)}
                  onDesactivar={(categoria) =>
                    ejecutar(() => desactivarCategoria(categoria.id), "Categoría desactivada: ya no aparece en el catálogo.")
                  }
                  onActivar={(categoria) => ejecutar(() => activarCategoria(categoria.id), "Categoría activada.")}
                />
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

export default CategoriesAdminPage;