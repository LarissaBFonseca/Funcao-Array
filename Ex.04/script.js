let vetor1 = [];
let vetor2 = [];
let resultado = [];
let posResultado = 0;

for (let i = 0; i < 5; i++) {
    vetor1[i] = Number(prompt(`Digite o ${i + 1}º valor do Vetor 1:`));
}

for (let i = 0; i < 5; i++) {
    vetor2[i] = Number(prompt(`Digite o ${i + 1}º valor do Vetor 2:`));
}

for (let i = 0; i < 5; i++) {

    for (let j = 0; j < 5; j++) {

        if (vetor1[i] === vetor2[j]) {

            
            let existe = false;

            for (let k = 0; k < posResultado; k++) {
                if (resultado[k] === vetor1[i]) {
                    existe = true;
                }
            }

            if (existe === false) {
                resultado[posResultado] = vetor1[i];
                posResultado++;
            }
        }
    }
}

let mensagem = "Elementos em comum:\n";

for (let i = 0; i < posResultado; i++) {
    mensagem += resultado[i] + "\n";
}

alert(mensagem);
console.log(mensagem);