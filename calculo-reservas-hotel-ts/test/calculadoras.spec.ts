import { describe, it, expect } from "vitest";
import { CalculadoraClienteParticular } from "../src/calculadoras/CalculadoraClienteParticular";
import { CalculadoraTourOperador } from "../src/calculadoras/CalculadoraTourOperador";
import { reservasCaso1 } from "../src/datos/ejemplo-caso1";
import { reservasConDesayuno } from "../src/datos/ejemplo-caso2-con-desayuno";


/**
* Cálculos esperados (verificados a mano):
*
* === Caso 1 · Particular sin desayuno ===
* - standard pax1 x3 noches: 100 * 3 = 300
* - standard pax1 x4 noches: 100 * 4 = 400
* - suite pax2 x1 noche: (150 + 40) * 1 = 190
* Bruto = 890; Descuento = 0; Subtotal = 890
* IVA(21%) = 186.9; Total = 1076.9
*
* === Caso 2 · Tour operador sin desayuno ===
* - Precios: todas 100€/noche
* - standard pax1 x3 noches: 100 * 3 = 300
* - standard pax1 x4 noches: 100 * 4 = 400
* - suite pax2 x1 noche: (100 + 40) * 1 = 140
* Bruto = 840; Descuento(15%) = 126; Subtotal = 714
* IVA(21%) = 149.94; Total = 863.94
*
* === Adicional · Particular con desayuno ===
* - standard pax1 x3 noches sin desayuno: 100 * 3 = 300
* - standard pax1 x4 noches sin desayuno: 100 * 4 = 400
* - suite pax2 x1 noche CON desayuno: (150 + 40 + 2*15) * 1 = 220
* Bruto = 920; Descuento = 0; Subtotal = 920
* IVA(21%) = 193.2; Total = 1113.2
*
* === Adicional · Tour operador con desayuno ===
* - Precios: todas 100€/noche, dto 15%
* - standard pax1 x3 noches: 100 * 3 = 300
* - standard pax1 x4 noches: 100 * 4 = 400
* - suite pax2 x1 noche CON desayuno: (100 + 40 + 2*15) * 1 = 170
* Bruto = 870; Descuento(15%) = 130.5; Subtotal = 739.5
* IVA(21%) = 155.295; Total = 895.795 → redondeado 895.8
*/


describe("Calculadoras de reservas", () => {
  it("Caso 1 · Cliente particular (sin desayuno)", () => {
    const calc = new CalculadoraClienteParticular(reservasCaso1);
    const res = calc.calcular();
    expect(res.bruto).toBe(890);
    expect(res.descuento).toBe(0);
    expect(res.subtotal).toBe(890);
    expect(res.total).toBeCloseTo(890 * 1.21);
  });

  it("Caso 2 · Cliente particular (con desayuno)", () => {
    const calc = new CalculadoraClienteParticular(reservasConDesayuno);
    const res = calc.calcular();
    expect(res.bruto).toBe(1015);
    expect(res.descuento).toBe(0);
    expect(res.subtotal).toBe(1015);
    expect(res.total).toBeCloseTo(1015 * 1.21);
  });
});