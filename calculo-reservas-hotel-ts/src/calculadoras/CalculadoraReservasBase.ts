import { CARGO_DESAYUNO, CARGO_PERSONA_ADICIONAL, IVA } from "../pricing";
import type { Reserva, ResultadoCalculo, TablaPrecios } from "../tipos";
import { redondear2 } from "../utils";





export interface OpcionesCalculo {
iva?: number; // por defecto 21%
cargoExtraPax?: number; // por defecto 40 €/persona/noche
cargoDesayuno?: number; // por defecto 15 €/persona/noche
descuento?: number; // por defecto 0
}


export class CalculadoraReservasBase {
protected reservas: Reserva[];
protected precios: TablaPrecios;
protected iva: number;
protected cargoExtraPax: number;
protected cargoDesayuno: number;
protected descuento: number;


constructor(
reservas: Reserva[],
precios: TablaPrecios,
opciones: OpcionesCalculo = {}
) {
this.reservas = reservas;
this.precios = precios;
this.iva = opciones.iva ?? IVA;
this.cargoExtraPax = opciones.cargoExtraPax ?? CARGO_PERSONA_ADICIONAL;
this.cargoDesayuno = opciones.cargoDesayuno ?? CARGO_DESAYUNO;
this.descuento = opciones.descuento ?? 0;
}


setReservas(reservas: Reserva[]) {
this.reservas = reservas;
}


protected precioBasePorNoche(tipo: keyof TablaPrecios): number {
const p = this.precios[tipo];
if (p == null) throw new Error(`No hay precio para el tipo de habitación: ${String(tipo)}`);
return p;
}


protected calcularImporteLinea(r: Reserva): number {
const precioBase = this.precioBasePorNoche(r.tipoHabitacion);
const extrasPax = Math.max(0, r.pax - 1) * this.cargoExtraPax;
const desayuno = (r.desayuno ? r.pax * this.cargoDesayuno : 0);
const porNoche = precioBase + extrasPax + desayuno;
return porNoche * r.noches;
}


calcular(): ResultadoCalculo {
const bruto = this.reservas.reduce((acc, r) => acc + this.calcularImporteLinea(r), 0);
const descuento = redondear2(bruto * (this.descuento > 0 ? this.descuento : 0));
const subtotal = redondear2(bruto - descuento);
const iva = redondear2(subtotal * this.iva);
const total = redondear2(subtotal + iva);
return { bruto: redondear2(bruto), descuento, subtotal, iva, total };
}
}