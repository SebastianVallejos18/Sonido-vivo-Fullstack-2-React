import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import "bootstrap/dist/css/bootstrap.min.css";
import RegisterPage from "./pages/RegisterPage";
import ContactPage from "./pages/ContactPage";
import CatalogPage from "./pages/CatalogPage";
import NotFoundPage from "./pages/NotFoundPage";
import CartPage from "./pages/CartPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CheckoutPage from "./pages/CheckoutPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import OffersPage from "./pages/OffersPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SinPermisoPage from "./pages/SinPermisoPage";
import RutaProtegida from "./components/organisms/RutaProtegida";
import MyOrdersPage from "./pages/MyOrdersPage";
import OrderDetailPage from "./pages/OrderDetailPage";
import OrdersPanelPage from "./pages/OrdersPanelPage";
import ProductsAdminPage from "./pages/ProductsAdminPage";
import UbicacionesAdminPage from "./pages/UbicacionesAdminPage";
import PagoResultadoPage from "./pages/PagoResultadoPage";
import VentasPage from "./pages/VentasPage";
import StockCriticoPage from "./pages/StockCriticoPage";
import AdminPanelPage from "./pages/AdminPanelPage";
import UserOrdersPage from "./pages/UserOrdersPage";
import ProfilePage from "./pages/ProfilePage";
import ReceiptPage from "./pages/ReceiptPage";
import CategoriesAdminPage from "./pages/CategoriesAdminPage";
import NosotrosPage from "./pages/NosotrosPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RutaProtegida pagina={<HomePage />} />} />
        <Route path="/catalogo" element={<RutaProtegida pagina={<CatalogPage />} />} />

        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage/>} />

        <Route path="/contact" element={<RutaProtegida pagina={<ContactPage />} />} />
        <Route path="/perfil" element={<RutaProtegida pagina={<ProfilePage />} />} />
        <Route path="/nosotros" element={<RutaProtegida pagina={<NosotrosPage />} />} />
        <Route path="/blog" element={<RutaProtegida pagina={<BlogPage />} />} />
        <Route path="/blog/:slug" element={<RutaProtegida pagina={<BlogPostPage />} />} />
        <Route path="/carrito" element={<RutaProtegida pagina={<CartPage />} />} />
        <Route path="/producto/:slug" element={<RutaProtegida pagina={<ProductDetailPage />} />} />
        <Route path="/ofertas" element={<RutaProtegida pagina={<OffersPage />} />} />
        <Route path="/admin" element={<RutaProtegida roles={["ADMIN"]} pagina={<AdminUsersPage />} />} />
        <Route path="/confirmacion" element={<RutaProtegida roles={["CLIENTE"]} pagina={<CheckoutPage />} />} />
        <Route path="/mis-pedidos" element={<RutaProtegida roles={["CLIENTE"]} pagina={<MyOrdersPage />} />} / >
        <Route  path="/pago/resultado"element={<RutaProtegida roles={["CLIENTE"]} pagina={<PagoResultadoPage />} />} />
        <Route path="/pedidos/:id" element={<RutaProtegida pagina={<OrderDetailPage />} />} />
        <Route path="/pedidos/:id/comprobante" element={<RutaProtegida pagina={<ReceiptPage />} />} />
        <Route path="/vendedor/pedidos" element={<RutaProtegida roles={["ADMIN", "VENDEDOR"]} pagina={<OrdersPanelPage />} />} />
         <Route
          path="/gestion/productos"
          element={<RutaProtegida roles={["ADMIN", "VENDEDOR"]} pagina={<ProductsAdminPage />} />}
        />
        <Route
          path="/admin/usuarios/:id/pedidos"
          element={<RutaProtegida roles={["ADMIN"]} pagina={<UserOrdersPage />} />}
        />
        <Route
          path="/admin/panel"
          element={<RutaProtegida roles={["ADMIN"]} pagina={<AdminPanelPage />} />}
        />
        <Route
          path="/gestion/categorias"
          element={<RutaProtegida roles={["ADMIN", "VENDEDOR"]} pagina={<CategoriesAdminPage />} />}
        />
        <Route
          path="/gestion/stock-critico"
          element={<RutaProtegida roles={["ADMIN", "VENDEDOR"]} pagina={<StockCriticoPage />} />}
        />
        <Route
          path="/gestion/ubicaciones"
          element={<RutaProtegida roles={["ADMIN"]} pagina={<UbicacionesAdminPage />} />}
        />    
        <Route
          path="/reportes/ventas"
          element={<RutaProtegida roles={["ADMIN"]} pagina={<VentasPage />} />}
        />            
        <Route path="/sin-permiso" element={<RutaProtegida pagina={<SinPermisoPage />} />} />
        <Route path="*" element={<RutaProtegida pagina={<NotFoundPage />} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;