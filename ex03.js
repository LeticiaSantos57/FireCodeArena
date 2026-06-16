let quantidade = Number(prompt("Quantos números deseja cadastrar?"));

let pares = [];
let impares = [];

for (let i = 0; i < quantidade; i++) {
    let numero = Number(prompt(`Digite o ${i + 1}º número:`));

    if (isNaN(numero)) {
        alert("Valor inválido! Digite um número.");
        i--; // repete essa posição
        continue;
    }

    if (numero % 2 === 0) {
        pares.push(numero);
    } else {
        impares.push(numero);
    }
}

alert(
    "Números pares: " + pares.join(", ") +
    "\nNúmeros ímpares: " + impares.join(", ")
);

console.log("Números pares:", pares);
console.log("Números ímpares:", impares);