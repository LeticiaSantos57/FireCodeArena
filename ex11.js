const readline = require('readline-sync');

let n = Number(readline.question("Digite um número inteiro positivo: "));

let fatorial = 1;

for (let i = n; i >= 1; i--) {
    fatorial *= i;
}

console.log(`O fatorial de ${n} é: ${fatorial}`);