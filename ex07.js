let numeros = [2, 5, 8, 13, 20, 7, 10, 3, 6, 9];

let contadorPares = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        contadorPares++;
    }
}

console.log("Quantidade de números pares:", contadorPares);