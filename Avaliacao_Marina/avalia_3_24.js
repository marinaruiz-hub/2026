let tempoEmpresa = parseInt(prompt("Digite o seu tempo de empresa"));
let salarioBruto = parseFloat(prompt("Digite o seu salário bruto"));

if (tempoEmpresa > 5) {
    let bonus = salarioBruto * 0.1;
    let salarioLiquido = salarioBruto + bonus;
    alert(`Seu salário era de ${salarioBruto} ao adicionar um bônus de ${bonus} seu salário será de ${salarioLiquido}`);
}
else {
    let bonus = salarioBruto * 0.05;
    let salarioLiquido = salarioBruto + bonus;
    alert(`Seu salário era de ${salarioBruto} ao adicionar um bônus de ${bonus} seu salário será de ${salarioLiquido}`);
}