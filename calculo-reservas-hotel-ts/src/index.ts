import { CalculadoraClienteParticular } from "./calculadoras/CalculadoraClienteParticular";
import { CalculadoraTourOperador } from "./calculadoras/CalculadoraTourOperador";
import { reservasCaso1 } from "./datos/ejemplo-caso1";
import { reservasConDesayuno } from "./datos/ejemplo-caso2-con-desayuno";


console.log("== Caso 1 · Cliente particular (sin desayuno) ==");
const calcParticular = new CalculadoraClienteParticular(reservasCaso1);
console.log(calcParticular.calcular());


console.log("\n== Caso 2 · Tour operador (sin desayuno) ==");
const calcTour = new CalculadoraTourOperador(reservasCaso1);
console.log(calcTour.calcular());


console.log("\n== Adicional · Particular con desayuno ==");
const calcParticularDes = new CalculadoraClienteParticular(reservasConDesayuno);
console.log(calcParticularDes.calcular());


console.log("\n== Adicional · Tour operador con desayuno ==");
const calcTourDes = new CalculadoraTourOperador(reservasConDesayuno);
console.log(calcTourDes.calcular());