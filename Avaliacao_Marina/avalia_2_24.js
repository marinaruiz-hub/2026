let idade = parseInt(prompt("Digite sua idade"));
let certificacaoTecnica = prompt("Você possui certificação técnica (sim/não)?");

if (idade >= 18 && certificacaoTecnica == ("sim")) {
    alert(`Acesso Liberado`);
}
else if (idade >= 18 && certificacaoTecnica == ("não")) {
    alert(`Acesso negado! Você não possui mais de 18 anos e não possui certificação técnica`);
}

else if (idade < 18) {
    alert(`Acesso negado! Você não possui mais de 18 anos`);
}
else if (certificacaoTecnica == ("não")) {
    alert(`Acesso negado! Você não possui certificação técnica`);
}