import { Divisao } from './Divisao'
import { Soma } from './Soma'
import { Subtracao } from './Substração'
import { Multiplicacao } from './Multiplicacao'
import { Potencia } from './Potencia'
import { Bhaskara } from './bhaskara'
import * as readline from 'readline'

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => {
      resolve(resposta);
    })
  })
}

async function main() {
  const num1 = await perguntar('Digite o primeiro número: ');
  const num2 = await perguntar('Digite o segundo número: ');
  const operacao = await perguntar('Digite a operação: ');

  const numero1 = Number(num1);
  const numero2 = Number(num2);

  if (isNaN(numero1) || isNaN(numero2)) {
    console.log('Por favor, digite números válidos.');
  } else {
    switch (operacao.toLowerCase()) {
      case 'soma':
        console.log(`A soma dos números ${num1} e ${num2} é: ${new Soma().calcular(numero1, numero2)}`);
        break;

      case 'subtracao':
        console.log(`A subtração dos números ${num1} e ${num2} é: ${new Subtracao().calcular(numero1, numero2)}`);
        break;

      case 'multiplicacao':
        console.log(`A multiplicação dos números ${num1} e ${num2} é: ${new Multiplicacao().calcular(numero1, numero2)}`);
        break;

      case 'divisao':
        console.log(`A divisão dos números ${num1} e ${num2} é: ${new Divisao().calcular(numero1, numero2)}`);
        break;

      case 'potencia':
        console.log(`A potência dos números ${num1} e ${num2} é: ${new Potencia().calcular(numero1, numero2)}`);
        break;

      case 'bhaskara':
        const a = await perguntar('Digite o coeficiente A: ');
        const b = await perguntar('Digite o coeficiente B: ');
        const c = await perguntar('Digite o coeficiente C: ');

        const coefA = Number(a);
        const coefB = Number(b);
        const coefC = Number(c);

        if (isNaN(coefA) || isNaN(coefB) || isNaN(coefC)) {
          console.log('Por favor, digite coeficientes válidos.');
        } else {
          const bhaskara = new Bhaskara();
          console.log(bhaskara.calcular(coefA, coefB, coefC));
        }
        break;

      default:
        console.log('Operação inválida! Por favor, escolha uma operação válida.');
    }
  }

  rl.close();
}

main();
