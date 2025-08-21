import type { TablaPrecios } from "./tipos";


// Precios "tarifa particular"
export const PRECIOS_PARTICULAR: TablaPrecios = {
standard: 100,
suite: 150,
};


// Para tour operador todas las habitaciones cuestan 100€
export const PRECIOS_TOUR: TablaPrecios = {
standard: 100,
suite: 100,
};


export const CARGO_PERSONA_ADICIONAL = 40; // €/persona/noche
export const CARGO_DESAYUNO = 15; // €/persona/noche
export const IVA = 0.21; // 21%
export const DTO_TOUR = 0.15; // 15%