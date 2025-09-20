import { calcular } from "./Calcular";

export class Multiplicacao extends calcular{
    public calcular(number1: number, number2: number): number {
        return number1 * number2
    }
}