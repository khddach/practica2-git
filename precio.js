/**
 * Calcula el precio total de una reserva.
 * @param {number} plazas Número de plazas.
 * @param {number} precio Precio por plaza.
 * @returns {number} Importe total.
 */
export function total(plazas, precio) {
    return plazas * precio;
}