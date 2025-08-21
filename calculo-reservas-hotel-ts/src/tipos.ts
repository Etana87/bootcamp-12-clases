export type TipoHabitacion = "standard" | "suite";


export interface ReservaBase {
tipoHabitacion: TipoHabitacion;
pax: number; // personas que ocupan la habitación
noches: number; // número de noches
}


// Versión extendida con desayuno (campo opcional para cubrir ambos casos)
export interface Reserva extends ReservaBase {
desayuno?: boolean; // si no se indica, asumimos false
}


export type TablaPrecios = Record<TipoHabitacion, number>;


export interface ResultadoCalculo {
bruto: number; // suma antes de descuentos e IVA
descuento: number; // importe descontado (>= 0)
subtotal: number; // tras descuento y antes de IVA
iva: number; // importe del IVA aplicado
total: number; // total final con IVA
}