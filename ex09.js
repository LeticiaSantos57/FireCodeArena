const readline = require (`readline-sync`)
let nomes = ["Ana", "Bruno", "Carlos", "Mariana", "João"];

let  nomesprocurado= readline.question("digte um nome :")
let encontrado = false;
[

]
for (let i = 0; i < nomes.length;i++){
    if (nomes[i] === nomesprocurado) {
        encontrado = true
    }
}

if(encontrado == true) {
    console.log("nome encontrado")
} else {
    console.log("nome não encontrado")
}
     