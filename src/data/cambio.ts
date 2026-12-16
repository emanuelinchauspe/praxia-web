// Tipo de cambio de referencia para mostrar el precio aproximado en pesos.
// Se actualiza a mano: dólar oficial del Banco Nación, venta. Lo que se cobra
// sale del tipo de cambio del día de facturación, por eso la web dice "aprox.".
export const DOLAR_ARS = 1645;

// Redondeado a la centena: USD 29 → "$ 47.700".
export const enPesos = (usd: number): string =>
  '$ ' + (Math.round((usd * DOLAR_ARS) / 100) * 100).toLocaleString('es-AR');
