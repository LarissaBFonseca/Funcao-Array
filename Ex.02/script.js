let números = [];
let soma = 0;


for (let i = 0; i < 8; i++) {
    números[i] = Number(prompt(`Digite o ${i + 1}º número:`));
    soma += números[i];
}

let média = soma / 8;
let resultado = `Média: ${média}\n\nNúmeros acima dda média:\n`;

for (let i = 0; i < 8; i++) {
    if (números[i] > média) {
        resultado += números[i] + "\n";
    }
}

console.log(resultado);

alert(resultado);

