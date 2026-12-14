/**
 * Calcula el precio total de una reserva.
 * @param {number} plazas Número de plazas.
 * @param {number} precio Precio por plaza.
 * @returns {number} Importe total.
 */
export const total = (plazas, precio) => plazas * precio;