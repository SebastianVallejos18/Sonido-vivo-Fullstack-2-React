# Sonido Vivo – Frontend (Examen Final Transversal)
 
Aplicación web (SPA) de la tienda **Sonido Vivo** en **React + Vite**, conectada a la API REST del backend.
 
- **Backend:** [backend-fullstack-2](https://github.com/SebastianVallejos18/backend-fullstack-2)
- **Aplicación desplegada:** http://32.195.40.10:5173
- **Documentación de la API (Swagger):** http://32.195.40.10:5173/api-docs
- **Carpeta de Drive (documentos del EFT):** https://drive.google.com/drive/folders/1UhBwF-PorXAmK7vDMDS7_EXlZJyVqU1M?usp=sharing
- **[Video de presentación EFT](PEGAR_AQUI_EL_ENLACE_DEL_VIDEO)** · 00:00 Sebastián Vallejos · 10:00 Enzo Arriati

Desarrollo Full Stack II (DSY1104) · Sección 003D · Equipo 6 · Caso B
 
## Integrantes
- Sebastian Vallejos (seb.vallejos@duocuc.cl)
- Enzo Arriati (en.arriati@duocuc.cl)

## El caso
Sonido Vivo es una tienda de instrumentos y equipos musicales de Viña del Mar. Vendía por WhatsApp e Instagram, sin catálogo en línea ni control de stock en tiempo real. La aplicación permite:
 
| Rol | Puede |
|---|---|
| **Cliente** | Ver el catálogo con precios y stock, agregar al carrito, comprar con despacho o con retiro en un punto elegido en el mapa, pagar con Mercado Pago (modo de prueba), ver el estado, el historial, el código de seguimiento y el comprobante de sus pedidos, editar su perfil y leer Nosotros y el blog |
| **Vendedor** | Ver todos los pedidos y avanzar su estado cuando están pagados (con código de seguimiento al despachar), actualizar productos y stock, revisar el stock crítico y gestionar categorías |
| **Administrador** | Todo lo del vendedor, más: panel de administración, gestionar usuarios y ver los pedidos de cada uno, administrar la tienda y los puntos de retiro del mapa, desactivar productos y categorías, y ver los reportes de ventas y de pedidos por estado |
 
**Regla de seguridad del caso:** solo el inicio de sesión y el registro son públicos. Cualquier otra pantalla lleva al login y, después de entrar, vuelve a la que se había pedido.
 
## Tecnologías
- React 19 + Vite
- React Router (rutas protegidas por rol)
- Bootstrap / React-Bootstrap (diseño responsive: celular, tableta y escritorio)
- Axios (cliente HTTP con el token JWT y manejo de sesión vencida)
- Leaflet + React-Leaflet, con mapas de OpenStreetMap
- Vitest + Testing Library + jsdom (pruebas unitarias) y @vitest/coverage-v8 (cobertura)
- Mercado Pago Checkout Pro (el backend crea el cobro; el front redirige y verifica)

## Estructura del proyecto
```
src/
├── components/
│   ├── atoms/        Button, Input, Select, RolBadge...
│   ├── molecules/    FormField, Indicador, AvanzarEstado, BlogCard...
│   ├── organisms/    Header, Footer, formularios, tablas, MapaTienda, OrderHistory, Receipt, ResumenEstados...
│   └── templates/    estructura común de las páginas
├── pages/            una página por ruta
├── services/         llamadas a la API (api.js, auth y perfil, usuarios, productos, categorías, pedidos y pagos, ubicaciones) y carrito
├── utils/            validaciones, precios, pedidos, ubicaciones, reportes, rutas, comprobante (IVA), blog
└── data/             entradas del blog, imágenes y datos de apoyo para las pruebas
```
Los componentes siguen **Atomic Design** y reciben sus datos solo por `props`.
 
## Rutas
| Ruta | Página | Acceso |
|---|---|---|
| `/login`, `/register` | Inicio de sesión y registro | Público |
| `/` | Inicio | Con sesión |
| `/catalogo`, `/producto/:slug`, `/ofertas` | Catálogo, detalle (con stock) y ofertas | Con sesión |
| `/carrito` | Carrito (valida el stock antes de confirmar) | Con sesión |
| `/contact` | Mapa de la tienda y los puntos de retiro, y formulario de contacto | Con sesión |
| `/perfil` | Mi perfil: datos, teléfono, dirección y contraseña | Con sesión |
| `/nosotros`, `/blog`, `/blog/:slug` | Nosotros, blog y detalle de cada entrada | Con sesión |
| `/confirmacion` | Confirmar pedido: despacho o retiro con mapa | Cliente |
| `/mis-pedidos` | Historial, estado de entrega y de pago de mis pedidos | Cliente |
| `/pago/resultado` | Resultado del pago al volver de Mercado Pago | Cliente |
| `/pedidos/:id` | Detalle del pedido: historial, código de seguimiento, "Cómo llegar" si es retiro, y pagar o verificar el pago si está pendiente | El dueño del pedido, vendedor o admin |
| `/pedidos/:id/comprobante` | Comprobante imprimible con el IVA desglosado | El dueño del pedido, vendedor o admin |
| `/vendedor/pedidos` | Panel de pedidos: avanzar el estado de los pedidos pagados | Vendedor, Admin |
| `/gestion/productos` | Inventario: productos con código, marca, modelo, stock y stock mínimo | Vendedor, Admin |
| `/gestion/stock-critico` | Productos por reponer | Vendedor, Admin |
| `/gestion/categorias` | Categorías del catálogo | Vendedor, Admin |
| `/admin/panel` | Panel de administración con indicadores | Admin |
| `/admin` | Usuarios del sistema | Admin |
| `/admin/usuarios/:id/pedidos` | Pedidos de un usuario | Admin |
| `/gestion/ubicaciones` | Tienda y puntos de retiro del mapa | Admin |
| `/reportes/ventas` | Reportes: ventas por período y pedidos por estado | Admin |
| `/sin-permiso` | Acceso restringido | Con sesión |
 
## Cómo ejecutar
Requisitos: Node 22 y el backend corriendo (ver su README).
 
```bash
npm install
cp .env.example .env
npm run dev
```
Abrir http://localhost:5173.
 
### Conexión con la API
El `.env` tiene una sola variable:
```
VITE_API_URL=/api/v1
```
El front llama a la API en su **mismo origen** (`/api/v1/...`). Vite reenvía todo lo que empieza con `/api` al backend en `localhost:8080` (bloque `server.proxy` de `vite.config.js`). Así funciona igual si se entra por localhost o por la IP pública, no hay problemas de CORS y no hay que cambiar ninguna IP en el código.
 
## Pruebas unitarias
```bash
npm run test        # modo vigilancia
npm run test:run    # todas las pruebas una vez
npm run test:cov    # pruebas + reporte de cobertura (carpeta coverage/)
npm run lint        # revisión de código con oxlint
```
Resultado: **571 pruebas, 571 aprobadas**, con **95,27 % de líneas, 93,91 % de ramas y 94,63 % de funciones** cubiertas (detalle en el Informe de cobertura de pruebas, en la carpeta de Drive). Las páginas se prueban reemplazando los servicios con `vi.mock`, sin depender de la API. El mapa se prueba con Leaflet real en jsdom.
 
La configuración está en el bloque `test` de `vite.config.js` y en `src/setupTests.js`.
 
## Despliegue
El front corre en la misma instancia **EC2** que la API, con **Elastic IP**. La base de datos está en **Amazon RDS** (ver el README del backend).
 
## Material complementario
Carpeta de Drive con los documentos del EFT (ERS versión 4, manual de usuario, informe de cobertura de pruebas, modelo entidad-relación y video de presentación). La documentación de la API es Swagger (enlace arriba):
https://drive.google.com/drive/folders/1UhBwF-PorXAmK7vDMDS7_EXlZJyVqU1M?usp=sharing