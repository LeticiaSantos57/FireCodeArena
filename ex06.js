let notas = [7, 8, 6, 9];

let soma = 0;

// somando as notas com for
for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}

// calculando média
let media = soma / notas.length;

console.log("Média:", media);

// verificando situação
if (media >= 7) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}