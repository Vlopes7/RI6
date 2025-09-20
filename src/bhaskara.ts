export class Bhaskara{

    public calcular(a: number, b: number, c: number): string {
        const delta = b * b - 4 * a * c;

        if (delta > 0) {
            const x1 = (-b + Math.sqrt(delta)) / (2 * a);
            const x2 = (-b - Math.sqrt(delta)) / (2 * a);
            return `As raízes reais são: x1 = ${x1} e x2 = ${x2}`;
        } else if (delta === 0) {
            const x = -b / (2 * a);
            return `A única raiz real é: x = ${x}`;
        } else {
            const parteReal = -b / (2 * a);
            const parteImaginaria = Math.sqrt(-delta) / (2 * a);
            return `As raízes são complexas: x1 = ${parteReal} + ${parteImaginaria}i e x2 = ${parteReal} - ${parteImaginaria}i`;
        }
    }
}
