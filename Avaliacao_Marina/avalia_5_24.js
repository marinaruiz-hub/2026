let soma = 0;

for (dia = 1; dia <= 5; dia++){
    let producao = parseFloat(prompt("Digite a quantidade de peças produzidas no dia"));
    soma = soma + producao;
}
let media = soma / 5;
alert(`A média diária de peças produzidas foi de ${media}`);