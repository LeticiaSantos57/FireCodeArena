let numeros = [3, -5, 8, 0, 12, -1, 7, -9, 4, -6];

let contadorPositivos = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) {
        contadorPositivos++;
    }
}

console.log("Quantidade de números positivos:", contadorPositivos);