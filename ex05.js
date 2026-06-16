let numeros = [12, 5, 78, 34, 9];

let menor = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

console.log("O menor número do array é:", menor);