import { useEffect, useState } from "react";
import HomePageTemplate from "../components/templates/HomePageTemplate";
import ProfileForm from "../components/organisms/ProfileForm";
import RolBadge from "../components/atoms/RolBadge";
import { obtenerPerfil, actualizarPerfil, obtenerMensajeError } from "../services/authService";

// Cualquier usuario con sesión: ver y editar sus propios datos (el rol no se edita)
function ProfilePage() {
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    obtenerPerfil()
      .then((datos) => setPerfil(datos))
      .catch((e) => setError(obtenerMensajeError(e)));
  }, []);

  async function handleGuardar(datos) {
    setGuardando(true);
    try {
      const actualizado = await actualizarPerfil(datos);
      setPerfil(actualizado);
      setAviso(datos.passwordNueva ? "Datos y contraseña actualizados." : "Datos actualizados.");
      setError("");
    } catch (e) {
      setError(obtenerMensajeError(e));
      setAviso("");
    } finally {
      setGuardando(false);
    }
  }

  let contenido;
  if (!perfil && error) {
    contenido = <div className="alert alert-danger" role="alert">{error}</div>;
  } else if (!perfil) {
    contenido = <p className="text-muted">Cargando perfil...</p>;
  } else {
    contenido = (
      <>
        <p className="mb-4">
          Tu rol: <RolBadge rol={perfil.rol} /> <span className="small text-muted">(solo un administrador puede cambiarlo)</span>
        </p>
        {aviso ? <div className="alert alert-success" role="status">{aviso}</div> : null}
        {error ? <div className="alert alert-danger" role="alert">{error}</div> : null}
        {/* key: al guardar, el formulario se vuelve a armar con los datos nuevos y sin contraseñas */}
        <ProfileForm key={JSON.stringify(perfil)} perfil={perfil} onSubmit={handleGuardar} guardando={guardando} />
      </>
    );
  }

  return (
    <HomePageTemplate
      content={
        <div className="container my-4" style={{ maxWidth: "40rem" }}>
          <h1 className="h2 mb-3">Mi perfil</h1>
          {contenido}
        </div>
      }
    />
  );
}

export default ProfilePage;