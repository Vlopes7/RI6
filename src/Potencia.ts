import { calcular } from "./Calcular";

export class Potencia extends calcular{
    public calcular(number1: number, number2: number): number {
        return number1 ** number2
    }
}