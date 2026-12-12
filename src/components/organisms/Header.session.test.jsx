import { render, screen, act } from "@testing-library/react";
import { EVENTO_SESION } from "../../services/authService";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";


const renderHeader = () => render(<MemoryRouter><Header /></MemoryRouter>);

function guardarSesion(rol, nombre = "Usuario Prueba", segundosDeVida = 3600) {
  const payload = { exp: Math.floor(Date.now() / 1000) + segundosDeVida };
  const token = "x." + btoa(JSON.stringify(payload)) + ".firma";
  const sesion = { token, usuario: { id: 1, nombre, rol } };
  localStorage.setItem("sesion", JSON.stringify(sesion));
  return sesion;
}

describe("Header según la sesión", () => {
  it("muestra la etiqueta del rol al personal, pero no al cliente", () => {
    guardarSesion("VENDEDOR");
    const { unmount } = renderHeader();
    expect(screen.getByText("Vendedor")).toBeInTheDocument();
    unmount();

    guardarSesion("CLIENTE");
    renderHeader();
    expect(screen.queryByText("Vendedor")).not.toBeInTheDocument();
    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
  });  

  it("al ADMIN le muestra el menú Administración con Panel, Usuarios, Ubicaciones y Reportes", async () => {
    guardarSesion("ADMIN", "Dueño Tienda");
    renderHeader();

    await userEvent.click(screen.getByRole("button", { name: "Administración" }));

    expect(screen.getByRole("link", { name: "Panel" })).toHaveAttribute("href", "/admin/panel");
    expect(screen.getByRole("link", { name: "Usuarios" })).toHaveAttribute("href", "/admin");
    expect(screen.getByRole("link", { name: "Ubicaciones" })).toHaveAttribute("href", "/gestion/ubicaciones");
    expect(screen.getByRole("link", { name: "Reportes" })).toHaveAttribute("href", "/reportes/ventas");
  });

  it("saluda con el primer nombre junto al título", () => {
    guardarSesion("ADMIN", "Dueño Tienda");
    renderHeader();
    expect(screen.getByText("Hola, Dueño")).toBeInTheDocument();
  });

  it.each(["CLIENTE", "VENDEDOR"])("no muestra Administración a un %s", (rol) => {
    guardarSesion(rol);
    renderHeader();
    expect(screen.queryByRole("button", { name: "Administración" })).not.toBeInTheDocument();
  });

  it.each(["VENDEDOR", "ADMIN"])("el %s tiene el menú Gestión con Inventario, Stock crítico, Categorías y Pedidos", async (rol) => {
    guardarSesion(rol);
    renderHeader();
    await userEvent.click(screen.getByRole("button", { name: "Gestión" }));
    expect(screen.getByRole("link", { name: "Inventario" })).toHaveAttribute("href", "/gestion/productos");
    expect(screen.getByRole("link", { name: "Stock crítico" })).toHaveAttribute("href", "/gestion/stock-critico");
    expect(screen.getByRole("link", { name: "Categorías" })).toHaveAttribute("href", "/gestion/categorias");
    expect(screen.getByRole("link", { name: "Pedidos" })).toHaveAttribute("href", "/vendedor/pedidos");
  });

  it("no muestra Gestión a un CLIENTE", () => {
    guardarSesion("CLIENTE");
    renderHeader();
    expect(screen.queryByRole("button", { name: "Gestión" })).not.toBeInTheDocument();
  });

  it.each(["CLIENTE", "VENDEDOR", "ADMIN"])("con sesión, el %s tiene el enlace Mi perfil", (rol) => {
    guardarSesion(rol);
    renderHeader();
    expect(screen.getByRole("link", { name: "Mi perfil" })).toHaveAttribute("href", "/perfil");
  });

  it("cerrar sesión vuelve a mostrar Iniciar sesión", async () => {
    guardarSesion("ADMIN");
    renderHeader();
    await userEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));
    expect(screen.getByRole("link", { name: "Iniciar sesión" })).toBeInTheDocument();
  });

  it("sin sesión muestra Iniciar sesión y no muestra Administración", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Iniciar sesión" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Administración" })).not.toBeInTheDocument();
  });

  it("se actualiza al iniciar sesión sin recargar la página", () => {
    renderHeader();
    act(() => {
      guardarSesion("ADMIN");
      window.dispatchEvent(new Event(EVENTO_SESION));
    });
    expect(screen.getByRole("button", { name: "Administración" })).toBeInTheDocument();
  });
});