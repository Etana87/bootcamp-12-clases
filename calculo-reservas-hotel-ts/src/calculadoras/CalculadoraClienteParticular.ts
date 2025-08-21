import { CalculadoraReservasBase, OpcionesCalculo } from "./CalculadoraReservasBase";
import { PRECIOS_PARTICULAR } from "../pricing";
import type { Reserva, TablaPrecios } from "../tipos";


export class CalculadoraClienteParticular extends CalculadoraReservasBase {
constructor(reservas: Reserva[], precios: TablaPrecios = PRECIOS_PARTICULAR, opciones: OpcionesCalculo = {}) {
super(reservas, precios, { ...opciones, descuento: 0 });
}
}