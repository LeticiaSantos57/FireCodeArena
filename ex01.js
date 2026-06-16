let quantidade = Number(prompt("Quantos números deseja cadastrar?"));

let pares = [];
let impares = [];

for (let i = 0; i < quantidade; i++) {
    let numero = Number(prompt("Digite um número:"));

    if (numero % 2 == 0) {
        pares.push(numero);
    } else {
        impares.push(numero);
    }
}

console.log("Números pares:", pares);
console.log("Números ímpares:", impares);