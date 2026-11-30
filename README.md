# Sonido Vivo – Frontend (Evaluación Parcial 3)
 
Aplicación web (SPA) de la tienda **Sonido Vivo** en **React + Vite**, conectada a la API REST del backend.
 
- **Backend:** [backend-fullstack-2](https://github.com/SebastianVallejos18/backend-fullstack-2)
- **Aplicación desplegada:** http://34.237.71.249:5173
- **Documentación de la API (Swagger):** http://34.237.71.249:5173/api-docs

Desarrollo Full Stack II (DSY1104) · Grupo 6
 
## Integrantes
- Sebastian Vallejos (seb.vallejos@duocuc.cl)
- Enzo Arriati (en.arriati@duocuc.cl)

## El caso
Sonido Vivo es una tienda de instrumentos y equipos musicales de Viña del Mar. Vendía por WhatsApp e Instagram, sin catálogo en línea ni control de stock en tiempo real. La aplicación permite:
 
| Rol | Puede |
|---|---|
| **Cliente** | Ver el catálogo con precios y stock, agregar al carrito, comprar con despacho o con retiro en un punto elegido en el mapa, y ver el estado e historial de sus pedidos |
| **Vendedor** | Ver todos los pedidos y avanzar su estado, y actualizar productos y stock en Inventario |
| **Administrador** | Todo lo del vendedor, más: gestionar usuarios (crear, editar, asignar rol, desactivar), administrar la tienda y los puntos de retiro del mapa, desactivar productos y ver el resumen de ventas por período |
 
**Regla de seguridad del caso:** solo el inicio de sesión y el registro son públicos. Cualquier otra pantalla lleva al login y, después de entrar, vuelve a la que se había pedido.
 
## Tecnologías
- React 19 + Vite
- React Router (rutas protegidas por rol)
- Bootstrap / React-Bootstrap (diseño responsive: celular, tableta y escritorio)
- Axios (cliente HTTP con el token JWT y manejo de sesión vencida)
- Leaflet + React-Leaflet, con mapas de OpenStreetMap
- Vitest + Testing Library + jsdom (pruebas unitarias)

## Estructura del proyecto
```
src/
├── components/
│   ├── atoms/        Button, Input, Select, RolBadge...
│   ├── molecules/    FormField, Indicador, OrderSuccess...
│   ├── organisms/    Header, formularios, tablas, MapaTienda, ResumenVentas...
│   └── templates/    estructura común de las páginas
├── pages/            una página por ruta
├── services/         llamadas a la API (api.js, auth, usuarios, productos, pedidos, ubicaciones) y carrito
├── utils/            validaciones, precios, pedidos, ubicaciones, reportes, rutas
└── data/             imágenes de productos y datos de apoyo para las pruebas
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
| `/confirmacion` | Confirmar pedido: despacho o retiro con mapa | Cliente |
| `/mis-pedidos` | Historial y estado de mis pedidos | Cliente |
| `/pedidos/:id` | Detalle del pedido (con "Cómo llegar" si es retiro) | El dueño del pedido, vendedor o admin |
| `/vendedor/pedidos` | Panel de pedidos: avanzar el estado | Vendedor, Admin |
| `/gestion/productos` | Inventario: productos y stock | Vendedor, Admin |
| `/admin` | Usuarios del sistema | Admin |
| `/gestion/ubicaciones` | Tienda y puntos de retiro del mapa | Admin |
| `/reportes/ventas` | Resumen de ventas por período | Admin |
 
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
Resultado: **496 pruebas, 496 aprobadas**. Las páginas se prueban reemplazando los servicios con `vi.mock`, sin depender de la API. El mapa se prueba con Leaflet real en jsdom.
 
La configuración está en el bloque `test` de `vite.config.js` y en `src/setupTests.js`.
 
## Despliegue
El front corre en la misma instancia **EC2** que la API, con **Elastic IP**. La base de datos está en **Amazon RDS** (ver el README del backend).
 
## Material complementario
Carpeta de Drive con los documentos del semestre (ERS, manual de usuario, documentación de la API e integración):
https://drive.google.com/drive/folders/1UhBwF-PorXAmK7vDMDS7_EXlZJyVqU1M?usp=sharing
 