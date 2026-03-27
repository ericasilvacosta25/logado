function soma(a,b){
    return a+b
}
function divisao(a,b){
    return a/b
}
function multiplicacao(a,b){
    return a*b
}
function subtracao(a,b){
    return a-b
}
var opcao = prompt("Qual operação: 1.soma 2.divisao 3.multiplicacao 4.subtracao")
var a = parseInt(prompt("Digite um numero"))
var b = parseInt(prompt("Digite um numero"))
switch(opcao){
    case '1':
        alert(soma(a,b));break;
    case '2':
        alert(divisao(a,b).toFixed(2));break;
    case '3':
        alert(multiplicacao(a,b));break;
    case '4':
        alert(subtracao(a,b));break;
    default:
        alert("Opção Inválida")
}
