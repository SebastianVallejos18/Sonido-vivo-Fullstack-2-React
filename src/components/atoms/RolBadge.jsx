// Etiqueta de color con el rol del usuario.
// Se usa en el header (solo personal) y en la lista de usuarios del panel de administración.
const ESTILOS = {
  ADMIN: { texto: "Admin", fondo: "#a15dc9", color: "#ffffff" },
  VENDEDOR: { texto: "Vendedor", fondo: "#f04c0b", color: "#ffffff" },
  CLIENTE: { texto: "Cliente", fondo: "#00aab9", color: "#ffffff" },
};

// La lista de usuarios trae el rol como texto ("Administrador"); la sesión, como código ("ADMIN")
const CODIGO_SEGUN_TEXTO = { Administrador: "ADMIN", Vendedor: "VENDEDOR", Cliente: "CLIENTE" };

// props.rol: "ADMIN" / "VENDEDOR" / "CLIENTE" (o "Administrador" / "Vendedor" / "Cliente")
// props.elevado: true en el header, para que quede a la altura de la parte de arriba del título
function RolBadge(props) {
  const estilo = ESTILOS[props.rol] || ESTILOS[CODIGO_SEGUN_TEXTO[props.rol]];

  if (!estilo) {
    return null;
  }

  return (
    <span
      className={props.elevado ? "badge me-2 align-self-start" : "badge"}
      style={{
        backgroundColor: estilo.fondo,
        color: estilo.color,
        fontSize: "0.7rem",
        marginTop: props.elevado ? "0.35rem" : undefined,
      }}
    >
      {estilo.texto}
    </span>
  );
}

export default RolBadge;