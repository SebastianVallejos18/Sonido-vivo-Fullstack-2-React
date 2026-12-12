import { useState, useEffect } from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { contarProductos } from "../../services/carritoService";
import RolBadge from "../atoms/RolBadge";
import { obtenerSesion, cerrarSesion, tieneRol, EVENTO_SESION } from "../../services/authService";

// "Admin Sonido Vivo" -> "Admin": el saludo ocupa menos espacio en el menú
function primerNombre(nombre) {
  return nombre.trim().split(" ")[0];
}

function Header() {
  const [cantidad, setCantidad] = useState(contarProductos);
  const [sesion, setSesion] = useState(obtenerSesion);
  const navigate = useNavigate();

  // Carrito: cuando se agrega o quita un producto, se vuelve a contar.
  useEffect(() => {
    function actualizar() {
      setCantidad(contarProductos());
    }

    window.addEventListener("carrito-actualizado", actualizar);

    return () => {
      window.removeEventListener("carrito-actualizado", actualizar);
    };
  }, []);

  // Sesión: cuando alguien inicia o cierra sesión, se vuelve a leer.
  useEffect(() => {
    function actualizarSesion() {
      setSesion(obtenerSesion());
    }

    window.addEventListener(EVENTO_SESION, actualizarSesion);

    return () => {
      window.removeEventListener(EVENTO_SESION, actualizarSesion);
    };
  }, []);

  function handleCerrarSesion() {
    cerrarSesion();
    navigate("/");
  }

  return (
    <Navbar expand="xl" bg="dark" variant="dark" className="d-print-none">
      <Container>
        <div className="d-flex align-items-center">
          {tieneRol(sesion, "ADMIN", "VENDEDOR") ? <RolBadge rol={sesion.usuario.rol} elevado={true} /> : null}
          <Navbar.Brand as={Link} to="/" className="fs-2 fw-bold">
            Sonido Vivo
          </Navbar.Brand>
          {sesion ? (
            <Navbar.Text className="small text-nowrap d-none d-sm-inline me-3">
              Hola, {primerNombre(sesion.usuario.nombre)}
            </Navbar.Text>
          ) : null}
        </div>

        <Navbar.Toggle aria-controls="menu-principal" />

        <Navbar.Collapse id="menu-principal">
          <Nav className="ms-auto align-items-xl-center">
            <Nav.Link as={NavLink} to="/" end>
              Inicio
            </Nav.Link>
            
            <Nav.Link as={NavLink} to="/catalogo">
              Productos
            </Nav.Link>

            <Nav.Link as={NavLink} to="/ofertas">
              Ofertas
            </Nav.Link>

            <Nav.Link as={NavLink} to="/contact">
              Contacto
            </Nav.Link>

            <Nav.Link as={NavLink} to="/carrito">
              Carrito
              {cantidad > 0 ? (
                <span
                  className="badge rounded-pill bg-primary ms-1"
                  data-testid="contador-carrito"
                >
                  {cantidad}
                </span>
              ) : null}
            </Nav.Link>

          {tieneRol(sesion, "CLIENTE") ? (
            <Nav.Link as={NavLink} to="/mis-pedidos">
              Mis pedidos
            </Nav.Link>
          ) : null}
           {tieneRol(sesion, "ADMIN", "VENDEDOR") ? (
              <Nav.Link as={NavLink} to="/gestion/productos">
                Inventario
              </Nav.Link>
            ) : null}

          {tieneRol(sesion, "ADMIN", "VENDEDOR") ? (
            <Nav.Link as={NavLink} to="/gestion/stock-critico">
              Stock crítico
            </Nav.Link>
          ) : null}

          {tieneRol(sesion, "ADMIN", "VENDEDOR") ? (
            <Nav.Link as={NavLink} to="/gestion/categorias">
              Categorías
            </Nav.Link>
          ) : null}

          {tieneRol(sesion, "ADMIN", "VENDEDOR") ? (
            <Nav.Link as={NavLink} to="/vendedor/pedidos">
              Pedidos
            </Nav.Link>
          ) : null}

            {tieneRol(sesion, "ADMIN") ? (
              <NavDropdown title="Administración" id="menu-administracion" menuVariant="dark">
                <NavDropdown.Item as={NavLink} to="/admin/panel">
                  Panel
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/admin" end>
                  Usuarios
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/gestion/ubicaciones">
                  Ubicaciones
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/reportes/ventas">
                  Reportes
                </NavDropdown.Item>
              </NavDropdown>
            ) : null}

            {sesion ? (
              <Nav.Link as={NavLink} to="/perfil" className="text-nowrap">
                Mi perfil
              </Nav.Link>
            ) : null}

            {sesion ? (
              <Nav.Link as="button" type="button" className="text-nowrap" onClick={handleCerrarSesion}>
                Cerrar sesión
              </Nav.Link>
            ) : (
            <Nav.Link as={NavLink} to="/login">Iniciar sesión</Nav.Link>
          )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;