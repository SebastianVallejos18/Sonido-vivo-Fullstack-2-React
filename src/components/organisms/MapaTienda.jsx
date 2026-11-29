import L from "leaflet";
import { MapContainer, TileLayer, Marker, CircleMarker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import iconoUrl from "leaflet/dist/images/marker-icon.png";
import iconoRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import sombraUrl from "leaflet/dist/images/marker-shadow.png";
import { urlComoLlegar, textoTipo } from "../../utils/ubicaciones";

// Con Vite, el ícono por defecto de Leaflet sale roto: se arma a mano con sus imágenes
const iconoTienda = L.icon({
  iconUrl: iconoUrl,
  iconRetinaUrl: iconoRetinaUrl,
  shadowUrl: sombraUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Centro por defecto: Viña del Mar
const CENTRO_VINA = [-33.0245, -71.555];

// Escucha los clics en el mapa (solo se usa en la página del administrador)
function ClicEnMapa(props) {
  useMapEvents({
    click(evento) {
      props.onClickMapa(evento.latlng.lat, evento.latlng.lng);
    },
  });
  return null;
}

function contenidoPopup(ubicacion) {
  return (
    <Popup>
      <div className="fw-bold">{ubicacion.nombre}</div>
      <div className="small text-muted">{textoTipo(ubicacion.tipo)}</div>
      <div>{ubicacion.direccion}</div>
      {ubicacion.horario ? <div className="small">{ubicacion.horario}</div> : null}
      <a href={urlComoLlegar(ubicacion)} target="_blank" rel="noopener noreferrer">
        Cómo llegar
      </a>
    </Popup>
  );
}

// Props
// ubicaciones: tienda y puntos de retiro (de la API)
// seleccion: { latitud, longitud } del marcador que se está editando (opcional)
// onClickMapa: si viene, el mapa avisa dónde se hizo clic (opcional)
// altura: alto del mapa (opcional, por defecto 420px)
function MapaTienda(props) {
  const tienda = props.ubicaciones.find((ubicacion) => ubicacion.tipo === "TIENDA");
  const centro = tienda ? [tienda.latitud, tienda.longitud] : CENTRO_VINA;

  return (
    <MapContainer center={centro} zoom={12} style={{ height: props.altura || "420px" }} className="rounded shadow-sm">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {props.ubicaciones.map((ubicacion) =>
        ubicacion.tipo === "TIENDA" ? (
          <Marker key={ubicacion.id} position={[ubicacion.latitud, ubicacion.longitud]} icon={iconoTienda}>
            {contenidoPopup(ubicacion)}
          </Marker>
        ) : (
          <CircleMarker
            key={ubicacion.id}
            center={[ubicacion.latitud, ubicacion.longitud]}
            radius={10}
            pathOptions={{ color: "#198754", fillOpacity: 0.7 }}
          >
            {contenidoPopup(ubicacion)}
          </CircleMarker>
        )
      )}

      {props.seleccion ? (
        <CircleMarker
          center={[props.seleccion.latitud, props.seleccion.longitud]}
          radius={12}
          pathOptions={{ color: "#dc3545", dashArray: "4", fillOpacity: 0.3 }}
        />
      ) : null}

      {props.onClickMapa ? <ClicEnMapa onClickMapa={props.onClickMapa} /> : null}
    </MapContainer>
  );
}

export default MapaTienda;