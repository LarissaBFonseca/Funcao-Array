let nomes = [];
let idades = [];

for (let i = 0; i < 9; i++) {
    nomes[i] = prompt(`Digite o nome da ${i + 1}ª pessoa:`);
    idades[i] = Number(prompt(`Digite a idade de ${nomes[i]}:`));
}

let resultado = "Pessoas menores de idade:\n\n";

for (let i = 0; i < 9; i++) {
    if (idades[i] < 18) {
        resultado += `Nome: ${nomes[i]} | Idade: ${idades[i]} anos\n`;
    }
}

alert(resultado);
console.log(resultado);