// Cálculos del comprobante. Los precios de la tienda incluyen IVA (19%):
// del total se separa el neto y el IVA solo para informarlo.
export const TASA_IVA = 0.19;

export function desgloseIva(total) {
  const neto = Math.round(total / (1 + TASA_IVA));
  return { neto, iva: total - neto };
}

// N° de comprobante con ceros a la izquierda: pedido 18 -> "000018"
export function numeroComprobante(id) {
  return String(id).padStart(6, "0");
}