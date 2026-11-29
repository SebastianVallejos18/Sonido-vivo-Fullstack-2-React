// Link de Google Maps con la ruta desde donde está el cliente hasta la ubicación.
// Es un link normal: no necesita API key.
export function urlComoLlegar(ubicacion) {
  return (
    "https://www.google.com/maps/dir/?api=1&destination=" +
    ubicacion.latitud + "," + ubicacion.longitud
  );
}

export function textoTipo(tipo) {
  return tipo === "TIENDA" ? "Tienda física" : "Punto de retiro";
}

// El clic en el mapa trae muchos decimales; la base guarda 6
export function redondearCoordenada(valor) {
  return Number(valor.toFixed(6));
}