import { CalculadoraReservasBase, OpcionesCalculo } from "./CalculadoraReservasBase";
import { PRECIOS_TOUR, DTO_TOUR } from "../pricing";
import type { Reserva, TablaPrecios } from "../tipos";


export class CalculadoraTourOperador extends CalculadoraReservasBase {
constructor(reservas: Reserva[], precios: TablaPrecios = PRECIOS_TOUR, opciones: OpcionesCalculo = {}) {
super(reservas, precios, { ...opciones, descuento: DTO_TOUR });
}
}