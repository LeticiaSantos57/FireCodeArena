let numeros = [12, 5, 78, 34, 9];

let maior = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}

console.log("O maior número do array é:", maior);